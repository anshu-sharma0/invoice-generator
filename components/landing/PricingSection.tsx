import { pricingPlans } from "./data";

type PricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

function PricingCard({ name, price, description, features, highlighted }: PricingCardProps): JSX.Element {
  return (
    <article
      className={`relative overflow-hidden rounded-2xl border p-8 transition duration-300 ${
        highlighted
          ? "border-primary-600/60 bg-gradient-primary text-text-primary shadow-2xl shadow-primary-600/30"
          : "border-border-primary bg-gradient-card text-text-primary hover:border-primary-600/50 hover:shadow-lg hover:shadow-primary-600/10"
      }`}
    >
      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-300">
              {name}
            </p>
            <p className="mt-2 text-4xl font-bold tracking-tight">{price}</p>
          </div>
          {highlighted && (
            <span className="rounded-full bg-primary-400/20 px-3 py-1 text-xs uppercase tracking-widest text-primary-300 border border-primary-400/40">
              Popular
            </span>
          )}
        </div>
        <p className="mt-6 text-sm leading-7 text-text-secondary">{description}</p>
        <ul className="mt-8 space-y-3 text-sm leading-7 text-text-secondary">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-600/30 text-primary-300 flex-shrink-0">
                ✓
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <a
          href="/sign-up"
          className={`mt-10 inline-flex w-full items-center justify-center rounded-lg font-semibold transition ${
            highlighted
              ? "bg-text-primary text-bg-primary hover:bg-text-secondary shadow-lg shadow-primary-600/30 hover:shadow-xl"
              : "border border-border-primary bg-bg-surface/50 text-text-secondary hover:bg-bg-surface hover:border-primary-600/50"
          }`}
        >
          Choose plan
        </a>
      </div>
    </article>
  );
}

export function PricingSection(): JSX.Element {
  return (
    <section id="pricing" className="relative px-6 py-20 md:px-10 lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-600/5 via-transparent to-primary-600/5 opacity-50" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary-400">Transparent Pricing</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Plans for every Indian business
          </h2>
          <p className="mt-4 text-lg leading-8 text-text-secondary">
            Simple, transparent pricing with no hidden fees. Scale as your business grows.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.name}
              name={plan.name}
              price={plan.price}
              description={plan.description}
              features={plan.features}
              highlighted={plan.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
