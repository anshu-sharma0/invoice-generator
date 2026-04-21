import type {
  JewelleryInvoiceCalculations,
  JewelleryInvoiceItemInput,
} from "@/lib/types/billing";

function roundCurrency(value: number) {
  return Number(value.toFixed(2));
}

export function normalizeInvoiceItems(items: JewelleryInvoiceItemInput[]) {
  return items.map((item) => ({
    name: item.name.trim(),
    description: item.description?.trim() ?? "",
    hsnCode: item.hsnCode?.trim() ?? "",
    quantity: item.quantity ?? 1,
    weight: item.weight,
  }));
}

export function calculateJewelleryInvoiceTotals(input: {
  items: JewelleryInvoiceItemInput[];
  goldRate: number;
  makingCharges: number;
  wastageCost: number;
  gstPercent?: number;
}): JewelleryInvoiceCalculations & { gstPercent: number; normalizedItems: ReturnType<typeof normalizeInvoiceItems> } {
  const normalizedItems = normalizeInvoiceItems(input.items);
  const totalWeight = roundCurrency(
    normalizedItems.reduce((sum, item) => sum + item.weight * item.quantity, 0)
  );
  const gstPercent = input.gstPercent ?? 3;
  const goldPrice = roundCurrency(totalWeight * input.goldRate);
  const making = roundCurrency(totalWeight * input.makingCharges);
  const wastage = roundCurrency(totalWeight * input.wastageCost);
  const subtotal = roundCurrency(goldPrice + making + wastage);
  const gst = roundCurrency(subtotal * (gstPercent / 100));
  const finalAmount = roundCurrency(subtotal + gst);

  return {
    normalizedItems,
    gstPercent,
    totalWeight,
    goldPrice,
    making,
    wastage,
    subtotal,
    gst,
    finalAmount,
  };
}
