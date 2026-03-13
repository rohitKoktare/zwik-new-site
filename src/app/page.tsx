import Link from "next/link";

import { ArrowRight, BadgeCheck, Files, LibraryBig, Store } from "lucide-react";

import { ProductCard } from "@/components/inventory/product-card";
import { Badge } from "@/components/ui/badge";
import { inventoryItems, inventoryStats } from "@/data/inventory";

export default function Home() {
  const featuredItems = inventoryItems.slice(0, 3);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f1ede4_0%,#fcfbf8_30%,#ffffff_100%)] text-stone-950">
      <section className="px-6 py-6 md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-stone-300/80 bg-white/80 px-5 py-3 backdrop-blur">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
              ZWIK
            </p>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-stone-600 md:flex">
            <Link href="/">Home</Link>
            <Link href="/inventory">Inventory</Link>
          </nav>
          <Link
            href="/inventory"
            className="inline-flex h-8 items-center justify-center rounded-full bg-primary px-2.5 text-sm font-medium whitespace-nowrap text-primary-foreground transition-all hover:opacity-90"
          >
            Browse library
          </Link>
        </div>
      </section>

      <section className="px-6 pb-16 pt-10 md:px-10 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <Badge variant="outline" className="rounded-full px-4 py-1">
              Read-only ecommerce catalog
            </Badge>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
                A polished inventory library for customers and Amazon brand
                verification
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-stone-600">
                This starter project gives you a clean Next.js storefront that
                presents products without payments or checkout, ideal for brand
                documentation, catalog sharing, and trust-building with buyers.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/inventory"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-primary px-6 text-sm font-medium whitespace-nowrap text-primary-foreground transition-all hover:opacity-90"
              >
                Open inventory
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="#featured"
                className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium whitespace-nowrap text-foreground transition-all hover:bg-muted"
              >
                View featured items
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {inventoryStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-stone-300/70 bg-white/75 p-5 shadow-sm backdrop-blur"
                >
                  <p className="text-sm text-stone-500">{stat.label}</p>
                  <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: LibraryBig,
                title: "Central inventory",
                text: "Store product records, specs, and verification notes in one organized library.",
              },
              {
                icon: BadgeCheck,
                title: "Verification support",
                text: "Present SKU-level details clearly for Amazon and other marketplace checks.",
              },
              {
                icon: Store,
                title: "Customer browsing",
                text: "Show collections and product highlights without adding payment or checkout flows.",
              },
              {
                icon: Files,
                title: "Reusable starter",
                text: "Built with Next.js, npm, Tailwind, and shadcn/ui for easy expansion later.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-stone-300/70 bg-white/80 p-6 shadow-sm backdrop-blur"
              >
                <div className="inline-flex rounded-2xl bg-stone-900 p-3 text-white">
                  <item.icon className="size-5" />
                </div>
                <h2 className="mt-4 text-xl font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-stone-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
                Featured library items
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Start with a few flagship products
              </h2>
            </div>
            <Link
              href="/inventory"
              className="inline-flex h-8 items-center justify-center rounded-full border border-border bg-background px-2.5 text-sm font-medium whitespace-nowrap text-foreground transition-all hover:bg-muted"
            >
              See all products
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredItems.map((item) => (
              <ProductCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
