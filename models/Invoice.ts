import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";

const invoiceItemSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    hsnCode: {
      type: String,
      trim: true,
      default: "",
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },
    weight: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    _id: false,
  }
);

const invoiceSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    clientId: {
      type: Schema.Types.ObjectId,
      ref: "Client",
      required: true,
      index: true,
    },
    clientSnapshot: {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      phone: {
        type: String,
        trim: true,
        default: "",
      },
    },
    searchableClientName: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    invoiceNumber: {
      type: String,
      trim: true,
      default: "",
    },
    invoiceDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    items: {
      type: [invoiceItemSchema],
      required: true,
      validate: {
        validator: (items: unknown[]) => items.length > 0,
        message: "At least one invoice item is required.",
      },
    },
    goldRate: {
      type: Number,
      required: true,
      min: 0,
    },
    makingCharges: {
      type: Number,
      required: true,
      min: 0,
    },
    wastageCost: {
      type: Number,
      required: true,
      min: 0,
    },
    gstPercent: {
      type: Number,
      required: true,
      min: 0,
      default: 3,
    },
    totalWeight: {
      type: Number,
      required: true,
      min: 0,
    },
    goldPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    making: {
      type: Number,
      required: true,
      min: 0,
    },
    wastage: {
      type: Number,
      required: true,
      min: 0,
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    gst: {
      type: Number,
      required: true,
      min: 0,
    },
    finalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

invoiceSchema.index({ userId: 1, createdAt: -1 });
invoiceSchema.index({ userId: 1, clientId: 1, invoiceDate: -1 });
invoiceSchema.index({ userId: 1, searchableClientName: 1, invoiceDate: -1 });
invoiceSchema.index(
  { userId: 1, invoiceNumber: 1 },
  {
    unique: true,
    partialFilterExpression: {
      invoiceNumber: { $type: "string", $ne: "" },
    },
  }
);

invoiceSchema.pre("validate", function setSearchableClientName() {
  if (this.clientSnapshot?.name) {
    this.searchableClientName = this.clientSnapshot.name.trim().toLowerCase();
  }
});

export type InvoiceDocument = InferSchemaType<typeof invoiceSchema>;

export const InvoiceModel =
  (models.Invoice as Model<InvoiceDocument>) ||
  model<InvoiceDocument>("Invoice", invoiceSchema);
