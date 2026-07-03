import Link from "next/link"

import { siteConfig } from "@/lib/site-config"

/** Desktop navigation. Root-relative hashes jump to home-page sections from any route. */
export function MainNav() {
  return (
    <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
      {siteConfig.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  )
}
