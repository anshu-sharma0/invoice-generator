import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserId, unauthorizedResponse } from "@/lib/auth/session";
import { buildPaginatedResponse, getPaginationParams } from "@/lib/api/pagination";
import { connectToDatabase } from "@/lib/db/mongodb";
import { calculateJewelleryInvoiceTotals } from "@/lib/invoices/calculations";
import { buildInvoiceListFilter } from "@/lib/invoices/queries";
import { createInvoiceSchema } from "@/lib/invoices/schemas";
import { serializeInvoice } from "@/lib/invoices/serializers";
import { getUserPricingSettings } from "@/lib/settings/data";
import { ClientModel } from "@/models/Client";
import { InvoiceModel } from "@/models/Invoice";

function getInvoiceListSearchParams(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  return {
    search: searchParams.get("search"),
    from: searchParams.get("from"),
    to: searchParams.get("to"),
  };
}

export async function GET(request: NextRequest) {
  const userId = await getCurrentUserId();

  if (!userId) {
    return unauthorizedResponse();
  }

  await connectToDatabase();

  const pagination = getPaginationParams(request.nextUrl.searchParams);
  const filters = getInvoiceListSearchParams(request);
  const queryFilter = buildInvoiceListFilter({ userId, ...filters });

  const [invoices, totalItems] = await Promise.all([
    InvoiceModel.find(queryFilter)
      .sort({ invoiceDate: -1, createdAt: -1 })
      .skip(pagination.skip)
      .limit(pagination.pageSize)
      .lean(),
    InvoiceModel.countDocuments(queryFilter),
  ]);

  return NextResponse.json(
    buildPaginatedResponse({
      items: invoices.map(serializeInvoice),
      page: pagination.page,
      pageSize: pagination.pageSize,
      totalItems,
    })
  );
}

export async function POST(request: NextRequest) {
  const userId = await getCurrentUserId();

  if (!userId) {
    return unauthorizedResponse();
  }

  const body = await request.json();
  const parsedBody = createInvoiceSchema.safeParse(body);

  if (!parsedBody.success) {
    return NextResponse.json(
      {
        error: parsedBody.error.issues[0]?.message ?? "Invalid invoice payload.",
      },
      { status: 400 }
    );
  }

  const userPricingSettings = await getUserPricingSettings(userId);
  const {
    client,
    items,
    goldRate = userPricingSettings.goldRate,
    makingCharges = userPricingSettings.makingCharges,
    wastageCost = userPricingSettings.wastageCost,
    gstPercent = userPricingSettings.gstPercent,
    notes,
    invoiceDate,
    invoiceNumber,
  } = parsedBody.data;

  const calculations = calculateJewelleryInvoiceTotals({
    items,
    goldRate,
    makingCharges,
    wastageCost,
    gstPercent,
  });

  await connectToDatabase();

  const normalizedClientName = client.name.trim().toLowerCase();
  const normalizedClientPhone = client.phone?.trim() ?? "";

  let existingClient = await ClientModel.findOne({
    userId: new Types.ObjectId(userId),
    searchableName: normalizedClientName,
    phone: normalizedClientPhone,
  }).lean();

  if (!existingClient) {
    existingClient = (
      await ClientModel.create({
        userId: new Types.ObjectId(userId),
        name: client.name.trim(),
        phone: normalizedClientPhone,
      })
    ).toObject();
  }

  try {
    const invoice = await InvoiceModel.create({
      userId: new Types.ObjectId(userId),
      clientId: existingClient._id,
      clientSnapshot: {
        name: existingClient.name,
        phone: existingClient.phone ?? "",
      },
      invoiceNumber: invoiceNumber?.trim() ?? "",
      invoiceDate: invoiceDate ? new Date(invoiceDate) : new Date(),
      items: calculations.normalizedItems,
      goldRate,
      makingCharges,
      wastageCost,
      gstPercent: calculations.gstPercent,
      totalWeight: calculations.totalWeight,
      goldPrice: calculations.goldPrice,
      making: calculations.making,
      wastage: calculations.wastage,
      subtotal: calculations.subtotal,
      gst: calculations.gst,
      finalAmount: calculations.finalAmount,
      notes: notes?.trim() ?? "",
    });

    return NextResponse.json(
      {
        message: "Invoice created successfully.",
        invoice: serializeInvoice(invoice.toObject()),
      },
      { status: 201 }
    );
  } catch (error) {
    const maybeMongoError = error as { code?: number };

    if (maybeMongoError.code === 11000) {
      return NextResponse.json(
        {
          error: "Invoice number already exists for this user.",
        },
        { status: 409 }
      );
    }

    throw error;
  }
}
