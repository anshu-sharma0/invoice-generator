import Link from "next/link";
import { navItems } from "./data";

export function NavBar(): JSX.Element {
  return (
    <header className="sticky top-0 z-30 border-b border-border-primary bg-bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-text-primary font-bold text-lg">
            In
          </div>
          <span className="text-lg font-semibold tracking-tight text-text-primary">Invoice Hub</span>
        </div>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`px-3 py-2 text-sm transition ${item.isPrimary
                  ? "bg-gradient-primary rounded-lg font-semibold text-text-primary shadow-glow-primary hover:shadow-lg hover:shadow-primary-600/50"
                  : "font-medium text-text-secondary hover:text-primary-400"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button className="inline-flex items-center justify-center rounded-lg bg-gradient-primary px-3 py-2 text-sm font-semibold text-text-primary transition hover:shadow-lg hover:shadow-primary-600/40 md:hidden">
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
