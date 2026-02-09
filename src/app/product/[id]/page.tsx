import { notFound } from "next/navigation";
import { fetchProductById } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Money } from "@/components/shared/money";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await fetchProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 md:px-6">
      <Card>
        <CardHeader>
          <Badge variant="secondary">{product.category}</Badge>
          <CardTitle className="mt-3 text-2xl">{product.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-muted-foreground">{product.description}</p>
          <p className="text-sm text-muted-foreground">Vendor: {product.vendorName}</p>
          <p className="text-xl font-semibold tabular-nums">
            <Money amountKobo={product.priceKobo} />
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
