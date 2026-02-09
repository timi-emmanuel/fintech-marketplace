import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchProducts } from "@/lib/api";
import { Money } from "@/components/shared/money";

export default async function HomePage() {
  const featured = (await fetchProducts()).slice(0, 3);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 md:px-6">
      <section className="rounded-3xl border border-border bg-card p-8 shadow-card">
        <p className="mb-3 inline-flex rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold tracking-wide text-muted-foreground">
          Fintech Clean Theme
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
          Multi-vendor marketplace built for escrow correctness and clear money flows.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          Customers pay once, platform fees are explicit, vendor balances stay escrowed until release conditions are met.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/marketplace">
            <Button size="lg">Browse marketplace</Button>
          </Link>
          <Link href="/checkout">
            <Button variant="outline" size="lg">View checkout flow</Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {featured.map((product) => (
          <article key={product.id} className="glass-top rounded-2xl border border-border/70 p-4">
            <p className="text-xs text-muted-foreground">{product.vendorName}</p>
            <p className="mt-2 text-sm font-medium">{product.title}</p>
            <p className="mt-1 text-lg font-semibold tabular-nums">
              <Money amountKobo={product.priceKobo} />
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Trustworthy</CardTitle>
            <CardDescription>Conservative palette, clear hierarchy, explicit statuses.</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Readable</CardTitle>
            <CardDescription>High contrast text with minimal visual noise on dense pages.</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Fast</CardTitle>
            <CardDescription>Subtle accents, limited blur, and lightweight components.</CardDescription>
          </CardHeader>
        </Card>
      </section>
    </main>
  );
}
