interface InvoiceDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function InvoiceDetailsPage({ params }: InvoiceDetailsPageProps) {
  const { id } = await params;

  return (
    <section className="rounded-3xl border border-dashed border-orange-200 bg-white p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
        Invoice details
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-950">Invoice {id}</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        This protected detail page is ready for the backend invoice fetch in the API step.
      </p>
    </section>
  );
}
