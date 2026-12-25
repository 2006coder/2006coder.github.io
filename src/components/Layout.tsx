import { Link } from "./Link";
import type { ReactNode } from "react";
import { setupNavigation } from "../navigation";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Education", href: "/#education" },
  { label: "Skills", href: "/#skills" },
];

export function Layout({ children, home }: { children: ReactNode; home: boolean }) {
  return (
    <div className="min-h-screen pb-[env(safe-area-inset-bottom)] font-sans text-[clamp(1.0625rem,4.6vw,1.125rem)] leading-[1.6] text-zinc-800 md:text-2xl md:leading-[1.58]">
      <header ref={setupNavigation} className="site-header sticky top-0 z-20 bg-paper">
        <div className="page-width border-b border-rule md:flex md:items-center md:justify-between">
          <div className="flex min-h-[var(--nav-height)] items-center justify-between gap-4">
            <Link
              href="/"
              variant="navigation"
              className="text-xl font-medium tracking-tight md:text-[1.625rem]"
            >
              Bach Pham
            </Link>
            <button
              type="button"
              aria-expanded="false"
              aria-controls="main-nav"
              className="min-h-11 cursor-pointer text-lg focus-visible:outline-2 focus-visible:outline-accent md:hidden"
            >
              <span aria-hidden="true">☰</span> <span>Menu</span>
            </button>
          </div>
          <nav
            id="main-nav"
            className="hidden flex-col gap-x-6 pb-4 text-lg md:flex md:text-xl md:flex-row md:flex-wrap md:pb-0 lg:gap-x-9 lg:text-[1.375rem] [&_a]:py-2"
            aria-label="Main navigation"
          >
            {navigation.map(({ label, href }) => (
              <Link variant="navigation" key={href} href={href}>
                {label}
              </Link>
            ))}
            <Link href="mailto:bachpham.edu@gmail.com">Email me</Link>
          </nav>
        </div>
      </header>
      <div className="page-width">
        <main
          className={home ? undefined : "mx-auto max-w-[850px] pt-8 md:pt-16 [&_[id]]:scroll-mt-4"}
        >
          {children}
        </main>
        <footer className="mt-12 border-t border-rule py-8 text-base md:mt-20 md:py-10 md:text-lg text-muted md:text-xl">
          <Link className="mr-6" href="https://github.com/2006coder">
            GitHub
          </Link>
          <Link href="https://www.linkedin.com/in/2006coder">LinkedIn</Link>
          <p className="mt-2 mb-0">Updated December 2026</p>
        </footer>
      </div>
    </div>
  );
}
