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
  notes?: string;
  invoiceNumber?: string;
  invoiceDate?: string;
}

export interface BillingUser {
  _id: Types.ObjectId | string;
  name: string;
  email: string;
  passwordHash?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BillingClient {
  _id: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  name: string;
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
  invoiceNumber?: string;
  invoiceDate: Date;
  items: BillingInvoiceItem[];
  goldRate: number;
  makingCharges: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
