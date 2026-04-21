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
    searchableName: {
      type: String,
      required: true,
      lowercase: true,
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

clientSchema.index({ userId: 1, searchableName: 1 });
clientSchema.index({ userId: 1, phone: 1 });

clientSchema.pre("validate", function setSearchableName() {
  if (this.name) {
    this.searchableName = this.name.trim().toLowerCase();
  }
});

export type ClientDocument = InferSchemaType<typeof clientSchema>;

export const ClientModel =
  (models.Client as Model<ClientDocument>) ||
  model<ClientDocument>("Client", clientSchema);
