import type { PaginatedResponse } from "@/lib/api/pagination";
import type { CreateInvoiceInput } from "@/lib/types/billing";
import type { PricingSettings } from "@/lib/settings/pricing";

export interface SerializedInvoiceItem {
  name: string;
  description: string;
  hsnCode: string;
  quantity: number;
  weight: number;
}

export interface SerializedInvoice {
  id: string;
  userId: string;
  clientId: string;
  client: {
    name: string;
    phone: string;
  };
  invoiceNumber: string;
  invoiceDate: string;
  items: SerializedInvoiceItem[];
  goldRate: number;
  makingCharges: number;
  wastageCost: number;
  gstPercent: number;
  totalWeight: number;
  goldPrice: number;
  making: number;
  wastage: number;
  subtotal: number;
  gst: number;
  finalAmount: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInvoiceResponse {
  message: string;
  invoice: SerializedInvoice;
}

export type InvoiceListResponse = PaginatedResponse<SerializedInvoice>;
export type CreateInvoiceRequest = CreateInvoiceInput;
export type { PricingSettings };
export interface PricingSettingsResponse {
  pricingDefaults: PricingSettings;
}
