import Link from "next/link";

import { ArrowRight, Package2 } from "lucide-react";

import type { InventoryItem } from "@/data/inventory";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ProductCardProps = {
  item: InventoryItem;
};

export function ProductCard({ item }: ProductCardProps) {
  return (
    <Card className="h-full border-border/70 bg-card/90 shadow-sm backdrop-blur">
      <CardHeader className="gap-3">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="outline">{item.category}</Badge>
          <Badge variant="secondary">{item.status}</Badge>
        </div>
        <div className="rounded-xl border border-border/60 bg-gradient-to-br from-stone-100 via-white to-amber-50 p-5">
          <div className="flex items-center gap-3 text-stone-500">
            <div className="rounded-full border border-stone-300/80 bg-white p-2">
              <Package2 className="size-4" />
            </div>
            <span className="text-xs uppercase tracking-[0.25em]">
              {item.collection}
            </span>
          </div>
        </div>
        <div className="space-y-1">
          <CardTitle className="text-xl">{item.name}</CardTitle>
          <CardDescription>{item.shortDescription}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-muted/60 p-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              SKU
            </p>
            <p className="mt-1 font-medium">{item.sku}</p>
          </div>
          <div className="rounded-lg bg-muted/60 p-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Range
            </p>
            <p className="mt-1 font-medium">{item.priceRange}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.marketplaces.map((marketplace) => (
            <Badge key={marketplace} variant="outline">
              {marketplace}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="mt-auto justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Lead time
          </p>
          <p className="font-medium">{item.leadTime}</p>
        </div>
        <Link
          href={`/inventory/${item.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-stone-600"
        >
          View record
          <ArrowRight className="size-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
