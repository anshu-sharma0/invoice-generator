import { z } from "zod";

export const pricingSettingsSchema = z.object({
  goldRate: z.coerce.number().min(0, "Gold rate must be 0 or more."),
  makingCharges: z.coerce.number().min(0, "Making charges must be 0 or more."),
  wastageCost: z.coerce.number().min(0, "Wastage cost must be 0 or more."),
  gstPercent: z.coerce.number().min(0, "GST percent must be 0 or more."),
});

export type PricingSettingsPayload = z.infer<typeof pricingSettingsSchema>;
