"use client";

import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import { formatCurrency, formatDate } from "@/lib/invoices/formatters";
import type { SerializedInvoice } from "@/lib/types/invoices";

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#fffdf8",
    color: "#0f172a",
    fontFamily: "Helvetica",
    fontSize: 11,
    padding: 28,
  },
  header: {
    borderBottom: "1 solid #fed7aa",
    marginBottom: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
  },
  subtitle: {
    color: "#64748b",
    marginTop: 4,
  },
  cardRow: {
    display: "flex",
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1 solid #fdba74",
    borderRadius: 10,
    flex: 1,
    padding: 12,
  },
  cardLabel: {
    color: "#9a3412",
    fontSize: 10,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  cardValue: {
    fontSize: 13,
    fontWeight: 700,
  },
  tableHeader: {
    backgroundColor: "#fff7ed",
    borderBottom: "1 solid #fed7aa",
    display: "flex",
    flexDirection: "row",
    padding: "10 8",
  },
  tableRow: {
    borderBottom: "1 solid #ffedd5",
    display: "flex",
    flexDirection: "row",
    padding: "10 8",
  },
  colItem: {
    flex: 2.4,
  },
  colSmall: {
    flex: 1,
    textAlign: "right",
  },
  totals: {
    alignSelf: "flex-end",
    marginTop: 18,
    width: 220,
  },
  totalRow: {
    borderBottom: "1 solid #ffedd5",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: "8 0",
  },
  totalStrong: {
    color: "#9a3412",
    fontWeight: 700,
  },
  notes: {
    borderTop: "1 solid #fed7aa",
    color: "#475569",
    marginTop: 18,
    paddingTop: 12,
  },
});

export function InvoicePdfDocument({ invoice }: { invoice: SerializedInvoice }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Jewellery Invoice</Text>
          <Text style={styles.subtitle}>
            Invoice {invoice.invoiceNumber || invoice.id.slice(-6).toUpperCase()}
          </Text>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Client</Text>
            <Text style={styles.cardValue}>{invoice.client.name}</Text>
            <Text>{invoice.client.phone || "No phone number"}</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Invoice Date</Text>
            <Text style={styles.cardValue}>{formatDate(invoice.invoiceDate)}</Text>
            <Text>GST {invoice.gstPercent}%</Text>
          </View>
        </View>

        <View style={styles.tableHeader}>
          <Text style={styles.colItem}>Item</Text>
          <Text style={styles.colSmall}>Qty</Text>
          <Text style={styles.colSmall}>Weight</Text>
        </View>

        {invoice.items.map((item, index) => (
          <View key={`${item.name}-${index}`} style={styles.tableRow}>
            <View style={styles.colItem}>
              <Text>{item.name}</Text>
              {item.description ? <Text>{item.description}</Text> : null}
            </View>
            <Text style={styles.colSmall}>{item.quantity}</Text>
            <Text style={styles.colSmall}>{item.weight.toFixed(2)} g</Text>
          </View>
        ))}

        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text>Total Weight</Text>
            <Text>{invoice.totalWeight.toFixed(2)} g</Text>
          </View>
          <View style={styles.totalRow}>
            <Text>Gold Price</Text>
            <Text>{formatCurrency(invoice.goldPrice)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text>Making</Text>
            <Text>{formatCurrency(invoice.making)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text>Wastage</Text>
            <Text>{formatCurrency(invoice.wastage)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text>GST</Text>
            <Text>{formatCurrency(invoice.gst)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalStrong}>Final Amount</Text>
            <Text style={styles.totalStrong}>{formatCurrency(invoice.finalAmount)}</Text>
          </View>
        </View>

        {invoice.notes ? <Text style={styles.notes}>Notes: {invoice.notes}</Text> : null}
      </Page>
    </Document>
  );
}
