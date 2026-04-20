import { Types } from "mongoose";

import { connectToDatabase } from "@/lib/db/mongodb";
import { serializeInvoice } from "@/lib/invoices/serializers";
import { InvoiceModel } from "@/models/Invoice";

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
