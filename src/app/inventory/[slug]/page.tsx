import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, BadgeCheck, Boxes, PackageCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { inventoryItems } from "@/data/inventory";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return inventoryItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = inventoryItems.find((entry) => entry.slug === slug);

  if (!item) {
    return {};
  }

  return {
    title: `${item.name} | ZWIK Catalog`,
    description: item.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = inventoryItems.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fffdf8_0%,#f6f1e8_100%)] px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <Link
          href="/inventory"
          className="inline-flex h-8 items-center justify-center gap-2 rounded-lg border border-border bg-background px-2.5 text-sm font-medium whitespace-nowrap text-foreground transition-all hover:bg-muted"
        >
          <ArrowLeft className="size-4" />
          Back to inventory
        </Link>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-[2rem] border border-border/70 bg-card/90 p-8 shadow-sm">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">{item.category}</Badge>
              <Badge variant="secondary">{item.status}</Badge>
              <Badge variant="outline">{item.collection}</Badge>
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
                {item.sku}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-stone-950 md:text-5xl">
                {item.name}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-stone-600">
                {item.description}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-muted/60 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Price range
                </p>
                <p className="mt-2 text-lg font-semibold">{item.priceRange}</p>
              </div>
              <div className="rounded-2xl bg-muted/60 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  MOQ
                </p>
                <p className="mt-2 text-lg font-semibold">{item.moq} units</p>
              </div>
              <div className="rounded-2xl bg-muted/60 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Lead time
                </p>
                <p className="mt-2 text-lg font-semibold">{item.leadTime}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6 rounded-[2rem] border border-border/70 bg-stone-950 p-8 text-stone-50 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/10 p-3">
                <PackageCheck className="size-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-stone-300">
                  Verification summary
                </p>
                <h2 className="mt-1 text-2xl font-semibold">
                  Listing-ready product record
                </h2>
              </div>
            </div>
            <div className="space-y-3 text-sm text-stone-300">
              {item.verificationNotes.map((note) => (
                <div key={note} className="flex gap-3">
                  <BadgeCheck className="mt-0.5 size-4 text-amber-300" />
                  <p>{note}</p>
                </div>
              ))}
            </div>
            <Separator className="bg-white/10" />
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-stone-300">
                Marketplace usage
              </p>
              <div className="flex flex-wrap gap-2">
                {item.marketplaces.map((marketplace) => (
                  <Badge
                    key={marketplace}
                    variant="outline"
                    className="border-white/20 text-white"
                  >
                    {marketplace}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-border/70 bg-card/90 p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <Boxes className="size-5 text-stone-500" />
              <h2 className="text-2xl font-semibold tracking-tight">
                Product specifications
              </h2>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Spec label="Material" value={item.material} />
              <Spec label="Finish" value={item.finish} />
              <Spec label="Dimensions" value={item.dimensions} />
              <Spec label="Collection" value={item.collection} />
            </div>
          </div>

          <div className="rounded-[2rem] border border-border/70 bg-card/90 p-8 shadow-sm">
            <h2 className="text-2xl font-semibold tracking-tight">
              Merchandising highlights
            </h2>
            <div className="mt-6 space-y-3">
              {item.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-2xl bg-muted/60 px-4 py-3 text-sm text-stone-700"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-muted/60 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-base font-medium">{value}</p>
    </div>
  );
}
