import { navItems } from "./data";

export function NavBar(): JSX.Element {
  return (
    <header className="sticky top-0 z-30 border-b border-orange-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <span className="text-lg font-semibold tracking-tight text-slate-950">Geninv</span>
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                item.isPrimary
                  ? "rounded-full bg-emerald-700 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-700/10 transition hover:bg-emerald-800"
                  : "text-sm font-medium text-slate-600 transition hover:text-slate-950"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button className="inline-flex items-center rounded-full bg-emerald-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 md:hidden">
          Menu
        </button>
      </div>
    </header>
  );
}
