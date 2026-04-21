import { features } from "./data";
import type { ReactNode } from "react";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
};

function FeatureCard({ title, description, icon }: FeatureCardProps): JSX.Element {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border-primary bg-gradient-card p-8 backdrop-blur-sm transition hover:border-primary-600/50 hover:shadow-lg hover:shadow-primary-600/10">
      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent" />
      </div>
      <div className="relative space-y-4">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary text-text-primary shadow-lg shadow-primary-600/30 transition duration-300 group-hover:shadow-primary-600/50">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        <p className="text-sm leading-6 text-text-secondary">{description}</p>
      </div>
    </article>
  );
}

export function FeaturesSection(): JSX.Element {
  return (
    <section id="features" className="relative px-6 py-20 md:px-10 lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-600/5 to-transparent opacity-50" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-400">Core Features</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Powerful tools designed for Indian businesses
          </h2>
          <p className="mt-4 text-lg leading-8 text-text-secondary">
            Everything you need for efficient inventory management, GST-compliant billing, and business growth.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
