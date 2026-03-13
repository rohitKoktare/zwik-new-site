import { InventoryBrowser } from "@/components/inventory/inventory-browser";
import { inventoryItems } from "@/data/inventory";

export default function InventoryPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f7f4ee_0%,#ffffff_28%,#faf7f2_100%)] px-6 py-16 md:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <section className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
            Read-only library
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-950 md:text-5xl">
            Centralized inventory records for customers and marketplace
            verification
          </h1>
          <p className="text-lg text-stone-600">
            This catalog is built to present product details clearly without any
            checkout flow, making it useful for internal reviews, Amazon brand
            verification support, and customer browsing.
          </p>
        </section>
        <InventoryBrowser items={inventoryItems} />
      </div>
    </main>
  );
}
