import { Types } from "mongoose";

import { InvoiceModel } from "@/models/Invoice";

export function buildInvoiceListFilter({
  userId,
  search,
  from,
  to,
}: {
  userId: string;
  search?: string | null;
  from?: string | null;
  to?: string | null;
}) {
  const filter: Record<string, unknown> = {
    userId: new Types.ObjectId(userId),
  };

  if (search?.trim()) {
    filter.searchableClientName = {
      $regex: search.trim().toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
  }

  if (from || to) {
    const invoiceDate: {
      $gte?: Date;
      $lte?: Date;
    } = {};

    if (from) {
      const fromDate = new Date(from);
      if (!Number.isNaN(fromDate.getTime())) {
        invoiceDate.$gte = fromDate;
      }
    }

    if (to) {
      const toDate = new Date(to);
      if (!Number.isNaN(toDate.getTime())) {
        toDate.setHours(23, 59, 59, 999);
        invoiceDate.$lte = toDate;
      }
    }

    if (invoiceDate.$gte || invoiceDate.$lte) {
      filter.invoiceDate = invoiceDate;
    }
  }

  return filter;
}
