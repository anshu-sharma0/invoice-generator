import Link from "next/link";

interface PaginationControlsProps {
  page: number;
  pageSize: number;
  pathname: string;
  searchParams?: Record<string, string | undefined>;
  totalPages: number;
}

function getHref(
  pathname: string,
  page: number,
  pageSize: number,
  searchParams?: Record<string, string | undefined>
) {
  const params = new URLSearchParams();

  Object.entries(searchParams ?? {}).forEach(([key, value]) => {
    if (value) {
      params.set(key, value);
    }
  });

  params.set("page", String(page));
  params.set("pageSize", String(pageSize));

  return `${pathname}?${params.toString()}`;
}

export function PaginationControls({
  page,
  pageSize,
  pathname,
  searchParams,
  totalPages,
}: PaginationControlsProps) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-dashed border-orange-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600">
        Page {page} of {totalPages}
      </p>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <Link
          aria-disabled={page <= 1}
          className="inline-flex h-10 items-center justify-center rounded-full border border-orange-200 px-4 text-sm font-medium text-slate-700 transition hover:bg-orange-50 aria-disabled:pointer-events-none aria-disabled:opacity-50"
          href={getHref(pathname, Math.max(1, page - 1), pageSize, searchParams)}
        >
          Previous
        </Link>
        <Link
          aria-disabled={page >= totalPages}
          className="inline-flex h-10 items-center justify-center rounded-full border border-orange-200 px-4 text-sm font-medium text-slate-700 transition hover:bg-orange-50 aria-disabled:pointer-events-none aria-disabled:opacity-50"
          href={getHref(pathname, Math.min(totalPages, page + 1), pageSize, searchParams)}
        >
          Next
        </Link>
      </div>
    </div>
  );
}
