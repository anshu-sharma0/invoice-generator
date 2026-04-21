"use client";

import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useFieldArray, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { InvoiceSummaryCard } from "@/components/invoices/invoice-summary-card";
import { calculateJewelleryInvoiceTotals } from "@/lib/invoices/calculations";
import { formatCurrency } from "@/lib/invoices/formatters";
import type { CreateInvoiceRequest, CreateInvoiceResponse, SerializedInvoice } from "@/lib/types/invoices";
import type { PricingSettings } from "@/lib/settings/pricing";

interface InvoiceFormValues extends CreateInvoiceRequest {}

function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="text-sm font-medium text-slate-700">{children}</span>;
}

function InputClassName() {
  return "mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base text-slate-900 outline-none transition focus:border-orange-400 focus:bg-white";
}

function SectionCard({
  children,
  description,
  title,
}: {
  children: ReactNode;
  description: string;
  title: string;
}) {
  return (
    <section className="rounded-[28px] border border-dashed border-orange-200 bg-white p-5 sm:p-6">
      <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function NewInvoiceForm({ pricingDefaults }: { pricingDefaults: PricingSettings }) {
  const [savedInvoice, setSavedInvoice] = useState<SerializedInvoice | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultValues = useMemo<InvoiceFormValues>(
    () => ({
      client: {
        name: "",
        phone: "",
      },
      items: [
        {
          name: "",
          description: "",
          hsnCode: "",
          quantity: 1,
          weight: 0,
        },
      ],
      goldRate: pricingDefaults?.goldRate ?? 0,
      makingCharges: pricingDefaults?.makingCharges ?? 0,
      wastageCost: pricingDefaults?.wastageCost ?? 0,
      gstPercent: pricingDefaults?.gstPercent ?? 3,
      notes: "",
      invoiceNumber: "",
      invoiceDate: new Date().toISOString().slice(0, 10),
    }),
    [pricingDefaults]
  );

  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
    watch,
  } = useForm<InvoiceFormValues>({
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchedValues = watch();

  const previewTotals = useMemo(
    () =>
      calculateJewelleryInvoiceTotals({
        items: watchedValues.items || [],
        goldRate: Number(watchedValues.goldRate || 0),
        makingCharges: Number(watchedValues.makingCharges || 0),
        wastageCost: Number(watchedValues.wastageCost || 0),
        gstPercent: Number(watchedValues.gstPercent || 0),
      }),
    [watchedValues]
  );

  const onSubmit = handleSubmit(async (values) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const payload = {
        ...values,
        invoiceDate: values.invoiceDate
          ? new Date(values.invoiceDate).toISOString()
          : undefined,
        items: values.items.map((item) => ({
          ...item,
          quantity: Number(item.quantity),
          weight: Number(item.weight),
        })),
        goldRate: Number(values.goldRate),
        makingCharges: Number(values.makingCharges),
        wastageCost: Number(values.wastageCost),
        gstPercent: Number(values.gstPercent),
      };

      const response = await fetch("/api/invoices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as CreateInvoiceResponse | { error: string };

      if (!response.ok || !("invoice" in result)) {
        setSubmitError("error" in result ? result.error : "Unable to save invoice.");
        return;
      }

      setSavedInvoice(result.invoice);
      reset(defaultValues);
    } catch (error) {
      console.error(error);
      setSubmitError("Something went wrong while saving the invoice.");
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
            New invoice
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950">Create a jewellery GST invoice</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            No browser storage, no lost drafts. This form submits directly to your backend and
            saves the invoice to MongoDB under the signed-in account.
          </p>
        </div>

        <form className="space-y-6" onSubmit={onSubmit}>
          <SectionCard
            description="Basic invoice metadata and customer details."
            title="Customer and invoice"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <FieldLabel>Customer name</FieldLabel>
                <input
                  className={InputClassName()}
                  placeholder="Amit Sharma"
                  {...register("client.name", { required: "Customer name is required." })}
                />
                {errors.client?.name ? (
                  <p className="mt-2 text-sm text-red-600">{errors.client.name.message}</p>
                ) : null}
              </label>
              <label className="block">
                <FieldLabel>Phone number</FieldLabel>
                <input
                  className={InputClassName()}
                  placeholder="+91 9876543210"
                  {...register("client.phone")}
                />
              </label>
              <label className="block">
                <FieldLabel>Invoice number</FieldLabel>
                <input
                  className={InputClassName()}
                  placeholder="INV-1001"
                  {...register("invoiceNumber")}
                />
              </label>
              <label className="block">
                <FieldLabel>Invoice date</FieldLabel>
                <input className={InputClassName()} type="date" {...register("invoiceDate")} />
              </label>
            </div>
          </SectionCard>

          <SectionCard
            description="Each item contributes weight to the backend calculation."
            title="Jewellery items"
          >
            <div className="space-y-4">
              {fields.map((field, index) => (
                <div
                  className="rounded-3xl border border-dashed border-orange-200 bg-[#fffdf8] p-4"
                  key={field.id}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">Item {index + 1}</p>
                    <button
                      className="inline-flex items-center text-sm font-medium text-slate-500 transition hover:text-red-600 disabled:opacity-40"
                      disabled={fields.length === 1}
                      onClick={() => remove(index)}
                      type="button"
                    >
                      <Trash2 className="mr-1 h-4 w-4" />
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="block md:col-span-2">
                      <FieldLabel>Item name</FieldLabel>
                      <input
                        className={InputClassName()}
                        placeholder="22K Gold Chain"
                        {...register(`items.${index}.name`, { required: "Item name is required." })}
                      />
                    </label>
                    <label className="block">
                      <FieldLabel>Quantity</FieldLabel>
                      <input
                        className={InputClassName()}
                        min="1"
                        step="1"
                        type="number"
                        {...register(`items.${index}.quantity`, { valueAsNumber: true, min: 1 })}
                      />
                    </label>
                    <label className="block">
                      <FieldLabel>Weight (grams)</FieldLabel>
                      <input
                        className={InputClassName()}
                        min="0"
                        step="0.01"
                        type="number"
                        {...register(`items.${index}.weight`, { valueAsNumber: true, min: 0 })}
                      />
                    </label>
                    <label className="block">
                      <FieldLabel>HSN code</FieldLabel>
                      <input
                        className={InputClassName()}
                        placeholder="7113"
                        {...register(`items.${index}.hsnCode`)}
                      />
                    </label>
                    <label className="block">
                      <FieldLabel>Description</FieldLabel>
                      <input
                        className={InputClassName()}
                        placeholder="Hallmarked / special note"
                        {...register(`items.${index}.description`)}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="mt-4 inline-flex items-center rounded-full border border-dashed border-orange-300 px-4 py-2 text-sm font-medium text-orange-700 transition hover:bg-orange-50"
              onClick={() =>
                append({
                  name: "",
                  description: "",
                  hsnCode: "",
                  quantity: 1,
                  weight: 0,
                })
              }
              type="button"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add item
            </button>
          </SectionCard>

          <SectionCard
            description="These values are prefilled from admin settings and can still be adjusted for a specific invoice."
            title="Pricing and GST"
          >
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
              </label>
              <label className="block md:col-span-2">
                <FieldLabel>Notes</FieldLabel>
                <textarea
                  className="mt-2 min-h-28 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-orange-400 focus:bg-white"
                  placeholder="Payment mode, delivery note, or any extra billing detail"
                  {...register("notes")}
                />
              </label>
            </div>
            <p className="mt-4 rounded-2xl bg-[#fffaf5] px-4 py-3 text-sm text-slate-600">
              Update global defaults anytime from <Link className="font-semibold text-orange-700 underline-offset-4 hover:underline" href="/settings">admin settings</Link>.
            </p>
          </SectionCard>

          {submitError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <Button className="h-12 rounded-full px-6 text-base" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Saving invoice..." : "Save invoice"}
            </Button>
            <Link
              className="inline-flex h-12 items-center justify-center rounded-full border border-orange-200 px-6 text-base font-medium text-slate-700 transition hover:bg-orange-50"
              href="/invoices"
            >
              Back to invoices
            </Link>
          </div>
        </form>
      </div>

      <div className="space-y-6">
        <section className="rounded-[32px] border border-dashed border-orange-200 bg-white p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
            Live totals
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Backend-aligned preview</h2>
          <div className="mt-5 grid gap-3">
            {[
              ["Total weight", `${previewTotals.totalWeight.toFixed(2)} g`],
              ["Gold price", formatCurrency(previewTotals.goldPrice)],
              ["Making", formatCurrency(previewTotals.making)],
              ["Wastage", formatCurrency(previewTotals.wastage)],
              ["GST", formatCurrency(previewTotals.gst)],
              ["Final amount", formatCurrency(previewTotals.finalAmount)],
            ].map(([label, value]) => (
              <div className="flex items-center justify-between rounded-2xl bg-[#fffaf5] px-4 py-3" key={label}>
                <p className="text-sm text-slate-600">{label}</p>
                <p className="text-sm font-semibold text-slate-950">{value}</p>
              </div>
            ))}
          </div>
        </section>

        {savedInvoice ? (
          <InvoiceSummaryCard invoice={savedInvoice} />
        ) : (
          <section className="rounded-[32px] border border-dashed border-orange-200 bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
              After saving
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">PDF and sharing actions will appear here</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Once the invoice is saved, you’ll be able to download the PDF and share the billing
              summary on WhatsApp using the backend response.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
