import type { Types } from "mongoose";

export interface JewelleryInvoiceItemInput {
  name: string;
  description?: string;
  hsnCode?: string;
  quantity?: number;
  weight: number;
}

export interface JewelleryInvoiceCalculations {
  totalWeight: number;
  goldPrice: number;
  making: number;
  wastage: number;
  subtotal: number;
  gst: number;
  finalAmount: number;
}

export interface CreateInvoiceInput {
  client: {
    name: string;
    phone?: string;
  };
  items: JewelleryInvoiceItemInput[];
  goldRate: number;
  makingCharges: number;
  wastageCost: number;
  gstPercent?: number;
  notes?: string;
  invoiceNumber?: string;
  invoiceDate?: string;
}

export interface BillingUser {
  _id: Types.ObjectId | string;
  name: string;
  email: string;
  phone?: string;
  image?: string;
  emailVerified?: Date | null;
  passwordHash?: string | null;
  pricingDefaults?: {
    goldRate: number;
    makingCharges: number;
    wastageCost: number;
    gstPercent: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface BillingClient {
  _id: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  name: string;
  searchableName: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BillingInvoiceItem extends JewelleryInvoiceItemInput {
  quantity: number;
}

export interface BillingInvoice extends JewelleryInvoiceCalculations {
  _id: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  clientId: Types.ObjectId | string;
  clientSnapshot: {
    name: string;
    phone?: string;
  };
  searchableClientName: string;
  invoiceNumber?: string;
  invoiceDate: Date;
  items: BillingInvoiceItem[];
  goldRate: number;
  makingCharges: number;
  wastageCost: number;
  gstPercent: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
