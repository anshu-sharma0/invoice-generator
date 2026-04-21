export function FinalCtaSection(): JSX.Element {
  return (
    <section className="relative px-6 py-20 md:px-10 lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-secondary-600/10 rounded-3xl" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl border border-border-primary bg-gradient-card p-12 shadow-2xl shadow-primary-600/20">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Ready to transform your business?
          </h2>
          <p className="text-lg leading-8 text-text-secondary">
            Join thousands of Indian businesses simplifying their operations with our GST-ready platform. Start free today.
          </p>
        </div>
        <a
          href="/sign-up"
          className="inline-flex flex-shrink-0 items-center justify-center rounded-lg bg-gradient-secondary px-8 py-3 font-semibold text-bg-primary transition hover:shadow-lg hover:shadow-secondary-600/40"
        >
          Start Free Trial
        </a>
      </div>
    </section>
  );
}
