export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
          Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">Welcome to your billing hub</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Authentication is now set up. Next we’ll connect invoice, client, and reporting data
          to this protected workspace.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Secure access", "Only signed-in users can reach SaaS pages."],
          ["Tenant isolation", "Session user identity is available for user-scoped queries."],
          ["Ready for APIs", "The protected app shell is in place for invoice workflows."],
        ].map(([title, copy]) => (
          <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-5" key={title}>
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
