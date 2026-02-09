import Link from "next/link";
import { cn } from "@/lib/cn";

type DashboardShellProps = {
  title: string;
  links: Array<{ href: string; label: string }>;
  pathname: string;
  children: React.ReactNode;
};

export function DashboardShell({ title, links, pathname, children }: DashboardShellProps) {
  return (
    <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 md:grid-cols-[240px_1fr] md:px-6">
      <aside className="rounded-2xl border border-border bg-card p-4 shadow-card">
        <p className="mb-4 text-sm font-semibold text-muted-foreground">{title}</p>
        <nav className="space-y-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block rounded-xl px-3 py-2 text-sm",
                  active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <section className="space-y-6">{children}</section>
    </main>
  );
}
