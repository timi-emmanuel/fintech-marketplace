"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Money } from "@/components/shared/money";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart-store";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <Card className="overflow-hidden">
      <Image
        src={product.image}
        alt={product.title}
        width={900}
        height={320}
        className="h-44 w-full object-cover"
      />
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Badge variant="secondary">{product.category}</Badge>
          <h3 className="text-base font-semibold">{product.title}</h3>
          <p className="text-sm text-muted-foreground">{product.description}</p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">{product.vendorName}</p>
            <p className="text-sm font-semibold">
              <Money amountKobo={product.priceKobo} />
            </p>
          </div>
          <Button onClick={() => addItem(product)}>Add to cart</Button>
        </div>
      </CardContent>
    </Card>
  );
}
