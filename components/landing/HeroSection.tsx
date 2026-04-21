export function HeroSection(): JSX.Element {
  return (
    <section id="home" className="bg-gradient-to-br from-orange-100 via-amber-100 to-emerald-50 px-6 pb-16 pt-10 md:px-10 lg:pb-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-2xl space-y-6">
          <span className="inline-flex rounded-full bg-amber-200 px-4 py-1 text-sm font-semibold text-amber-900 shadow-sm shadow-amber-100">
            Bharat-ready inventory
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Build fast, professional inventory workflows for <span className="text-emerald-700">Indian businesses</span>
            </h1>
            <p className="text-base leading-8 text-slate-600 sm:text-lg">
              Manage stock, GST invoices, and sales reports from one clean dashboard tailored for India.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="/sign-up"
              className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Start for free
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-amber-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-amber-300 hover:bg-amber-50"
            >
              See features
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 shadow-2xl shadow-slate-950/15 ring-1 ring-slate-900/10">
          <img
            src="/assets/heroimage-D5Tz6-rj.png"
            alt="Hero illustration of inventory dashboard"
            className="h-full min-h-[320px] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/90 to-transparent" />
        </div>
      </div>
    </section>
  );
}
