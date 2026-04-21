import { Types } from "mongoose";

import { connectToDatabase } from "@/lib/db/mongodb";
import { defaultPricingSettings, normalizePricingSettings } from "@/lib/settings/pricing";
import { UserModel } from "@/models/User";

export async function getUserPricingSettings(userId: string) {
  if (!Types.ObjectId.isValid(userId)) {
    return defaultPricingSettings;
  }

  await connectToDatabase();

  const user = await UserModel.findById(userId).select("pricingDefaults").lean();

  return normalizePricingSettings(user?.pricingDefaults);
}

export async function updateUserPricingSettings(
  userId: string,
  pricingDefaults: {
    goldRate: number;
    makingCharges: number;
    wastageCost: number;
    gstPercent: number;
  }
) {
  if (!Types.ObjectId.isValid(userId)) {
    return null;
  }

  await connectToDatabase();

  const user = await UserModel.findByIdAndUpdate(
    userId,
    {
      $set: {
        pricingDefaults,
      },
    },
    {
      new: true,
      runValidators: true,
      select: "pricingDefaults",
    }
  ).lean();

  return normalizePricingSettings(user?.pricingDefaults);
}
