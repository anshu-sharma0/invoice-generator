"use client";

import { pdf } from "@react-pdf/renderer";
import { CheckCircle2, Download, LoaderIcon } from "lucide-react";
import { saveAs } from "file-saver";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { InvoicePdfDocument } from "@/components/invoices/invoice-pdf-document";
import type { SerializedInvoice } from "@/lib/types/invoices";

export function DownloadInvoicePdfButton({ invoice }: { invoice: SerializedInvoice }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  useEffect(() => {
    if (status !== "done") {
      return;
    }

    const timeout = window.setTimeout(() => {
      setStatus("idle");
    }, 1200);

    return () => window.clearTimeout(timeout);
  }, [status]);

  return (
    <Button
      className="h-11 rounded-full px-5 text-sm"
      disabled={status === "loading"}
      onClick={async () => {
        try {
          setStatus("loading");
          const blob = await pdf(<InvoicePdfDocument invoice={invoice} />).toBlob();
          saveAs(blob, `${invoice.invoiceNumber || invoice.id}.pdf`);
          setStatus("done");
        } catch (error) {
          console.error(error);
          setStatus("idle");
        }
      }}
      type="button"
    >
      {status === "idle" ? <Download className="mr-2 h-4 w-4" /> : null}
      {status === "loading" ? <LoaderIcon className="mr-2 h-4 w-4 animate-spin" /> : null}
      {status === "done" ? <CheckCircle2 className="mr-2 h-4 w-4" /> : null}
      {status === "idle" ? "Download PDF" : null}
      {status === "loading" ? "Preparing PDF..." : null}
      {status === "done" ? "Downloaded" : null}
    </Button>
  );
}
