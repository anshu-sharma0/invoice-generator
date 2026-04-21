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
    <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition hover:shadow-md">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
      >
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{question}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
            {open ? "Tap again to close details." : "Tap to expand and see the answer."}
          </p>
        </div>
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 transition ${
            open ? "bg-orange-100 text-orange-800" : "bg-white text-orange-500"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-5 w-5 transition-transform ${open ? "rotate-180" : "rotate-0"}`}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="border-t border-orange-100 px-6 py-5 text-sm leading-7 text-slate-600">
          {answer}
        </div>
      )}
    </div>
  );
}

export function FaqSection(): JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-6 pb-20 pt-16 md:px-10 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Quickly find answers to the most common questions about billing, GST, and business setup.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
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
