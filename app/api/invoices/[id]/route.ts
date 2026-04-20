import { Types } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

import { getCurrentUserId, unauthorizedResponse } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/db/mongodb";
import { serializeInvoice } from "@/lib/invoices/serializers";
import { InvoiceModel } from "@/models/Invoice";

interface InvoiceRouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(_request: NextRequest, context: InvoiceRouteContext) {
  const userId = await getCurrentUserId();

  if (!userId) {
    return unauthorizedResponse();
  }

  const { id } = await context.params;

  if (!Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid invoice id." }, { status: 400 });
  }

  await connectToDatabase();

  const invoice = await InvoiceModel.findOne({
    _id: new Types.ObjectId(id),
    userId: new Types.ObjectId(userId),
  }).lean();

  if (!invoice) {
    return NextResponse.json({ error: "Invoice not found." }, { status: 404 });
  }

  return NextResponse.json({
    invoice: serializeInvoice(invoice),
  });
}
