import { notFound } from "next/navigation";

import { auth } from "@/auth";
import { InvoiceDetailsView } from "@/components/invoices/invoice-details-view";
import { getSerializedInvoiceForUser } from "@/lib/invoices/data";

interface InvoiceDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function InvoiceDetailsPage({ params }: InvoiceDetailsPageProps) {
  const session = await auth();
  const { id } = await params;
  const userId = session?.user?.id;

  if (!userId) {
    notFound();
  }

  const invoice = await getSerializedInvoiceForUser(userId, id);

  if (!invoice) {
    notFound();
  }

  return <InvoiceDetailsView invoice={invoice} />;
}
