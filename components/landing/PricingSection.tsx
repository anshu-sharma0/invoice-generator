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
      className={
        `rounded-[2rem] border p-8 shadow-sm transition duration-300 ` +
        (highlighted
          ? "border-emerald-300 bg-emerald-700 text-white shadow-emerald-700/10"
          : "border-orange-100 bg-white text-slate-950 hover:-translate-y-1 hover:shadow-md")
      }
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            {name}
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight">{price}</p>
        </div>
        {highlighted && (
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/90">
            Popular
          </span>
        )}
      </div>
      <p className="mt-6 text-sm leading-7 text-slate-200/90">{description}</p>
      <ul className="mt-8 space-y-3 text-sm leading-7 text-slate-100/90">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-white">
              ✓
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href="/sign-up"
        className={
          highlighted
            ? "mt-10 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-900 shadow-xl shadow-emerald-900/10 transition hover:bg-white/90"
            : "mt-10 inline-flex w-full items-center justify-center rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-50"
        }
      >
        Choose plan
      </a>
    </article>
  );
}

export function PricingSection(): JSX.Element {
  return (
    <section id="pricing" className="bg-slate-950/5 px-6 py-16 md:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">Pricing</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Choose the plan that fits your Indian business.
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Simple pricing built for small brands, stores, and growing teams across India.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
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
