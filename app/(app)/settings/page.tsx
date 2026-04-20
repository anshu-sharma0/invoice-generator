import { auth } from "@/auth";
import { AdminPricingSettingsForm } from "@/components/settings/admin-pricing-settings-form";
import { getUserPricingSettings } from "@/lib/settings/data";

export default async function SettingsPage() {
  const session = await auth();
  const pricingDefaults = await getUserPricingSettings(session?.user?.id ?? "");

  return <AdminPricingSettingsForm pricingDefaults={pricingDefaults} />;
}
