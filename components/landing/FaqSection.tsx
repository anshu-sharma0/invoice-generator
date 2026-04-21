"use client";

import { useState } from "react";
import { faqItems } from "./data";

function AccordionItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}): JSX.Element {
  return (
    <div className="group overflow-hidden rounded-xl border border-border-primary bg-gradient-card transition hover:border-primary-600/50 hover:shadow-lg hover:shadow-primary-600/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="flex-1">
          <h3 className="text-base font-semibold text-text-primary">{question}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-text-muted">
            {open ? "Click to collapse" : "Click to expand"}
          </p>
        </div>
        <span
          className={`inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition ${
            open
              ? "border-primary-600/50 bg-primary-600/20 text-primary-400"
              : "border-border-primary bg-bg-surface text-text-secondary"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="border-t border-border-primary px-6 py-5 text-sm leading-7 text-text-secondary">
          {answer}
        </div>
      )}
    </div>
  );
}

export function FaqSection(): JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-20 md:px-10 lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-600/5 via-transparent to-secondary-600/5 opacity-50" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-400">Got Questions?</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg leading-8 text-text-secondary">
            Find answers to common questions about our platform, pricing, GST compliance, and more.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {faqItems.map((item, index) => (
            <AccordionItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
