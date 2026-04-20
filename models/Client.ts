import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";

const clientSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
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
  {
    timestamps: true,
  }
);

clientSchema.index({ userId: 1, name: 1 });
clientSchema.index({ userId: 1, phone: 1 });

export type ClientDocument = InferSchemaType<typeof clientSchema>;

export const ClientModel =
  (models.Client as Model<ClientDocument>) ||
  model<ClientDocument>("Client", clientSchema);
