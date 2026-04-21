import { auth } from "@/auth";
import { NewInvoiceForm } from "@/components/invoices/new-invoice-form";
import { getUserPricingSettings } from "@/lib/settings/data";

export default async function NewInvoicePage() {
  const session = await auth();
  const pricingDefaults = await getUserPricingSettings(session?.user?.id ?? "");

  return <NewInvoiceForm pricingDefaults={pricingDefaults} />;
}
