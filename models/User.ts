import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";

const pricingDefaultsSchema = new Schema(
  {
    goldRate: {
      type: Number,
      min: 0,
      default: 0,
    },
    makingCharges: {
      type: Number,
      min: 0,
      default: 0,
    },
    wastageCost: {
      type: Number,
      min: 0,
      default: 0,
    },
    gstPercent: {
      type: Number,
      min: 0,
      default: 3,
    },
  },
  {
    _id: false,
  }
);

const userSchema = new Schema(
  {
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
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    image: {
      type: String,
      trim: true,
      default: "",
    },
    emailVerified: {
      type: Date,
      default: null,
    },
    passwordHash: {
      type: String,
      default: null,
    },
    pricingDefaults: {
      type: pricingDefaultsSchema,
      default: () => ({
        goldRate: 0,
        makingCharges: 0,
        wastageCost: 0,
        gstPercent: 3,
      }),
    },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ phone: 1 });

export type UserDocument = InferSchemaType<typeof userSchema>;

export const UserModel =
  (models.User as Model<UserDocument>) || model<UserDocument>("User", userSchema);
