export function HeroSection(): JSX.Element {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-bg px-6 py-20 md:px-10 lg:py-28">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary-600/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-600/5 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-2xl space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-600/30 bg-primary-600/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-primary-400 animate-pulse" />
            <span className="text-sm font-semibold text-primary-300">Trusted by Indian businesses</span>
          </div>
          
          <div className="space-y-6">
            <h1 className="text-5xl font-bold tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
              Powerful Inventory &{" "}
              <span className="bg-gradient-accent bg-clip-text text-transparent">
                Billing for India
              </span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-text-secondary sm:text-xl">
              Simplify your inventory management, GST compliance, and billing. Built specifically for Indian small businesses, retailers, and e-commerce sellers.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="/sign-up"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-primary px-8 py-3 font-semibold text-text-primary shadow-glow-primary transition hover:shadow-2xl hover:shadow-primary-600/40"
            >
              Get Started Free
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-lg border border-border-primary bg-bg-surface/50 px-8 py-3 font-semibold text-text-secondary transition hover:bg-bg-surface hover:border-primary-600/50"
            >
              Watch Demo
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 border-t border-border-primary pt-8">
            <div>
              <div className="text-2xl font-bold text-text-primary">10K+</div>
              <div className="text-sm text-text-secondary">Active Users</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-text-primary">₹0</div>
              <div className="text-sm text-text-secondary">Setup Fees</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-text-primary">24/7</div>
              <div className="text-sm text-text-secondary">Support</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-primary/20 blur-3xl rounded-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border-primary bg-gradient-card backdrop-blur-sm shadow-2xl shadow-primary-600/20">
            <img
              src="/assets/heroimage-D5Tz6-rj.png"
              alt="Hero illustration of inventory dashboard"
              className="h-full min-h-[400px] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg-primary to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
