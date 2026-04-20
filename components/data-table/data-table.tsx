import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  className?: string;
  header: string;
  key: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  emptyMessage?: string;
  rows: T[];
}

export function DataTable<T>({
  columns,
  emptyMessage = "No records found.",
  rows,
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-3xl border border-dashed border-orange-200 bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-orange-50/80">
            <tr>
              {columns.map((column) => (
                <th
                  className={cn(
                    "px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-600",
                    column.className
                  )}
                  key={column.key}
                  scope="col"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-sm text-slate-500"
                  colSpan={columns.length}
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr className="border-t border-dashed border-orange-100" key={index}>
                  {columns.map((column) => (
                    <td className={cn("px-4 py-4 text-sm text-slate-700", column.className)} key={column.key}>
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
