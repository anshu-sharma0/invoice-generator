import { Types } from "mongoose";

import { connectToDatabase } from "@/lib/db/mongodb";
import { buildInvoiceListFilter } from "@/lib/invoices/queries";
import { serializeInvoice } from "@/lib/invoices/serializers";
import { InvoiceModel } from "@/models/Invoice";

interface GetPaginatedInvoicesForUserOptions {
  userId: string;
  page: number;
  pageSize: number;
  search?: string | null;
  from?: string | null;
  to?: string | null;
}

export async function getSerializedInvoiceForUser(userId: string, invoiceId: string) {
  if (!Types.ObjectId.isValid(userId) || !Types.ObjectId.isValid(invoiceId)) {
    return null;
  }

  await connectToDatabase();

  const invoice = await InvoiceModel.findOne({
    _id: new Types.ObjectId(invoiceId),
    userId: new Types.ObjectId(userId),
  }).lean();

  if (!invoice) {
    return null;
  }

  return serializeInvoice(invoice);
}

export async function getPaginatedInvoicesForUser({
  userId,
  page,
  pageSize,
  search,
  from,
  to,
}: GetPaginatedInvoicesForUserOptions) {
  if (!Types.ObjectId.isValid(userId)) {
    return {
      invoices: [],
      totalItems: 0,
    };
  }

  await connectToDatabase();

  const skip = Math.max(0, (page - 1) * pageSize);
  const queryFilter = buildInvoiceListFilter({ userId, search, from, to });

  const [invoices, totalItems] = await Promise.all([
    InvoiceModel.find(queryFilter)
      .sort({ invoiceDate: -1, createdAt: -1 })
      .skip(skip)
      .limit(pageSize)
      .lean(),
    InvoiceModel.countDocuments(queryFilter),
  ]);

  return {
    invoices: invoices.map(serializeInvoice),
    totalItems,
  };
}

export async function getInvoiceDashboardSummary(userId: string) {
  if (!Types.ObjectId.isValid(userId)) {
    return {
      totalInvoices: 0,
      totalRevenue: 0,
      monthRevenue: 0,
      activeClients: 0,
    };
  }

  await connectToDatabase();

  const userObjectId = new Types.ObjectId(userId);
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const [summary] = await InvoiceModel.aggregate<{
    totalInvoices: number;
    totalRevenue: number;
    monthRevenue: number;
    activeClients: number;
  }>([
    {
      $match: {
        userId: userObjectId,
      },
    },
    {
      $group: {
        _id: null,
        totalInvoices: { $sum: 1 },
        totalRevenue: { $sum: "$finalAmount" },
        monthRevenue: {
          $sum: {
            $cond: [{ $gte: ["$invoiceDate", monthStart] }, "$finalAmount", 0],
          },
        },
        clients: { $addToSet: "$clientId" },
      },
    },
    {
      $project: {
        _id: 0,
        totalInvoices: 1,
        totalRevenue: 1,
        monthRevenue: 1,
        activeClients: { $size: "$clients" },
      },
    },
  ]);

  return (
    summary ?? {
      totalInvoices: 0,
      totalRevenue: 0,
      monthRevenue: 0,
      activeClients: 0,
    }
  );
}
