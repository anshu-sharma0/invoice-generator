import { NextResponse } from "next/server";

import { getCurrentUserId, unauthorizedResponse } from "@/lib/auth/session";
import { getUserPricingSettings, updateUserPricingSettings } from "@/lib/settings/data";
import { pricingSettingsSchema } from "@/lib/settings/schemas";

export async function GET() {
  const userId = await getCurrentUserId();

  if (!userId) {
    return unauthorizedResponse();
  }

  const pricingDefaults = await getUserPricingSettings(userId);

  return NextResponse.json({ pricingDefaults });
}

export async function PUT(request: Request) {
  const userId = await getCurrentUserId();

  if (!userId) {
    return unauthorizedResponse();
  }

  const body = await request.json();
  const parsedBody = pricingSettingsSchema.safeParse(body);

  if (!parsedBody.success) {
    return NextResponse.json(
      {
        error: parsedBody.error.issues[0]?.message ?? "Invalid settings payload.",
      },
      { status: 400 }
    );
  }

  const pricingDefaults = await updateUserPricingSettings(userId, parsedBody.data);

  if (!pricingDefaults) {
    return NextResponse.json({ error: "Unable to update settings." }, { status: 404 });
  }

  return NextResponse.json({
    message: "Pricing settings updated successfully.",
    pricingDefaults,
  });
}
