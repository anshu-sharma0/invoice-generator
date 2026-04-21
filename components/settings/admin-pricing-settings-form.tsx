"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import type { PricingSettings } from "@/lib/settings/pricing";
import type { PricingSettingsResponse } from "@/lib/types/invoices";

function InputClassName() {
  return "mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base text-slate-900 outline-none transition focus:border-orange-400 focus:bg-white";
}

function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="text-sm font-medium text-slate-700">{children}</span>;
}

export function AdminPricingSettingsForm({
  pricingDefaults,
}: {
  pricingDefaults: PricingSettings;
}) {
  const [isSaving, setIsSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const [serverSuccess, setServerSuccess] = useState("");

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<PricingSettings>({
    defaultValues: pricingDefaults,
  });

  const onSubmit = handleSubmit(async (values) => {
    setIsSaving(true);
    setServerError("");
    setServerSuccess("");

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as PricingSettingsResponse & {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setServerError(result.error ?? "Unable to save settings.");
        return;
      }

      setServerSuccess(result.message ?? "Settings saved.");
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong while saving settings.");
    } finally {
      setIsSaving(false);
    }
  });

  return (
    <section className="rounded-[32px] border border-dashed border-orange-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
            Admin settings
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950">Save default pricing and GST once</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            New invoices will automatically prefill these values, and invoice creation will also
            use them as fallback defaults on the server.
          </p>
        </div>

        <div className="rounded-3xl bg-[#fffaf5] px-4 py-4 text-sm text-slate-600">
          Override is still allowed per invoice whenever needed.
        </div>
      </div>

      <form className="mt-6 space-y-6" onSubmit={onSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <FieldLabel>Gold rate</FieldLabel>
            <input
              className={InputClassName()}
              min="0"
              step="0.01"
              type="number"
              {...register("goldRate", { valueAsNumber: true, min: 0 })}
            />
            {errors.goldRate ? (
              <p className="mt-2 text-sm text-red-600">Gold rate must be 0 or more.</p>
            ) : null}
          </label>

          <label className="block">
            <FieldLabel>Making charges per gram</FieldLabel>
            <input
              className={InputClassName()}
              min="0"
              step="0.01"
              type="number"
              {...register("makingCharges", { valueAsNumber: true, min: 0 })}
            />
            {errors.makingCharges ? (
              <p className="mt-2 text-sm text-red-600">Making charges must be 0 or more.</p>
            ) : null}
          </label>

          <label className="block">
            <FieldLabel>Wastage cost per gram</FieldLabel>
            <input
              className={InputClassName()}
              min="0"
              step="0.01"
              type="number"
              {...register("wastageCost", { valueAsNumber: true, min: 0 })}
            />
            {errors.wastageCost ? (
              <p className="mt-2 text-sm text-red-600">Wastage cost must be 0 or more.</p>
            ) : null}
          </label>

          <label className="block">
            <FieldLabel>GST %</FieldLabel>
            <input
              className={InputClassName()}
              min="0"
              step="0.01"
              type="number"
              {...register("gstPercent", { valueAsNumber: true, min: 0 })}
            />
            {errors.gstPercent ? (
              <p className="mt-2 text-sm text-red-600">GST percent must be 0 or more.</p>
            ) : null}
          </label>
        </div>

        {serverError ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {serverError}
          </p>
        ) : null}

        {serverSuccess ? (
          <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {serverSuccess}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Button className="h-12 rounded-full px-6 text-base" disabled={isSaving} type="submit">
            {isSaving ? "Saving settings..." : "Save settings"}
          </Button>
          <Link
            className="inline-flex h-12 items-center justify-center rounded-full border border-orange-200 px-6 text-base font-medium text-slate-700 transition hover:bg-orange-50"
            href="/invoices/new"
          >
            Create invoice
          </Link>
        </div>
      </form>
    </section>
  );
}
