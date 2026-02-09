import { fetchProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";

export default async function MarketplacePage() {
  const products = await fetchProducts();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Marketplace</h1>
      <p className="mt-2 text-sm text-muted-foreground">Browse products from approved vendors.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
