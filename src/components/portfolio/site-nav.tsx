import { navItems } from '@/data/portfolio'

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/88 text-white backdrop-blur">
      <nav className="site-container flex h-14 items-center justify-between gap-6">
        <a className="text-sm font-black" href="/" aria-label="home">
          Dev Portfolio
        </a>
        <div className="hidden items-center gap-7 text-xs font-semibold text-white/78 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="hover:text-primary transition-colors"
              href={`/${item.href}`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
