import Link from "next/link";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function TopNav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/60 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          MarketFlow NG
        </Link>
        <div className="hidden items-center gap-5 text-sm md:flex">
          <Link href="/marketplace" className="text-muted-foreground hover:text-foreground">Marketplace</Link>
          <Link href="/orders" className="text-muted-foreground hover:text-foreground">Orders</Link>
          <Link href="/vendor/dashboard" className="text-muted-foreground hover:text-foreground">Vendor</Link>
          <Link href="/admin/dashboard" className="text-muted-foreground hover:text-foreground">Admin</Link>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/cart" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Cart
          </Link>
        </div>
      </nav>
    </header>
  );
}
