import { z } from "zod";

const trimmedString = z.string().trim();

const invoiceItemSchema = z.object({
  name: trimmedString.min(1, "Item name is required."),
  description: trimmedString.optional(),
  hsnCode: trimmedString.optional(),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1.").default(1),
  weight: z.coerce.number().min(0, "Weight must be 0 or more."),
});

export const createInvoiceSchema = z.object({
  client: z.object({
    name: trimmedString.min(2, "Client name is required."),
    phone: trimmedString.optional(),
  }),
  items: z.array(invoiceItemSchema).min(1, "At least one item is required."),
  goldRate: z.coerce.number().min(0, "Gold rate must be 0 or more.").optional(),
  makingCharges: z.coerce.number().min(0, "Making charges must be 0 or more.").optional(),
  wastageCost: z.coerce.number().min(0, "Wastage cost must be 0 or more.").optional(),
  gstPercent: z.coerce.number().min(0, "GST percent must be 0 or more.").optional(),
  notes: trimmedString.optional(),
  invoiceNumber: trimmedString.optional(),
  invoiceDate: z.string().datetime().optional(),
});

export type CreateInvoicePayload = z.infer<typeof createInvoiceSchema>;
