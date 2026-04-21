export function FinalCtaSection(): JSX.Element {
  return (
    <section className="bg-emerald-900 px-6 py-16 text-white md:px-10 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-emerald-800/90 p-10 shadow-2xl shadow-emerald-950/20 lg:flex-row">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to simplify your India-based inventory management?
          </h2>
          <p className="mt-4 text-base leading-7 text-emerald-100">
            Start with a free plan and scale confidently with GST-ready invoices, stock control, and team workflows.
          </p>
        </div>
        <a
          href="/sign-up"
          className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-amber-200"
        >
          Get started for free
        </a>
      </div>
    </section>
  );
}
