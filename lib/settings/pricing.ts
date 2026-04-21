export interface PricingSettings {
  goldRate: number;
  makingCharges: number;
  wastageCost: number;
  gstPercent: number;
}

export const defaultPricingSettings: PricingSettings = {
  goldRate: 0,
  makingCharges: 0,
  wastageCost: 0,
  gstPercent: 3,
};

export function normalizePricingSettings(
  settings?: Partial<PricingSettings> | null
): PricingSettings {
  return {
    goldRate: Number(settings?.goldRate ?? defaultPricingSettings.goldRate),
    makingCharges: Number(settings?.makingCharges ?? defaultPricingSettings.makingCharges),
    wastageCost: Number(settings?.wastageCost ?? defaultPricingSettings.wastageCost),
    gstPercent: Number(settings?.gstPercent ?? defaultPricingSettings.gstPercent),
  };
}
