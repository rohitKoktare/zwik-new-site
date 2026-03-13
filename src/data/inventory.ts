export type InventoryItem = {
  slug: string;
  name: string;
  sku: string;
  collection: string;
  category: string;
  material: string;
  finish: string;
  moq: number;
  leadTime: string;
  priceRange: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  verificationNotes: string[];
  marketplaces: string[];
  dimensions: string;
  status: "Ready for verification" | "Customer favorite" | "Archive sample";
};

export const inventoryItems: InventoryItem[] = [
  {
    slug: "aurora-canvas-tote",
    name: "Aurora Canvas Tote",
    sku: "ZWK-TOT-001",
    collection: "Signature Carry",
    category: "Bags",
    material: "Organic cotton canvas",
    finish: "Matte natural weave",
    moq: 120,
    leadTime: "12-15 days",
    priceRange: "$18-$24",
    shortDescription:
      "Structured everyday tote designed for catalog photography and marketplace verification.",
    description:
      "A durable canvas tote with reinforced handles, interior bottle sleeve, and a clean silhouette that presents well in verification submissions and customer-facing catalogs.",
    highlights: [
      "Private-label ready interior branding patch",
      "Reinforced stitch detail on handle base",
      "Flat base for easier product photography",
    ],
    verificationNotes: [
      "Matches packaging insert and woven brand label",
      "Stored with front, side, and stitching photography references",
      "Consistent SKU naming used across documents",
    ],
    marketplaces: ["Amazon", "Retail wholesale", "Direct catalog"],
    dimensions: "15 x 12 x 5 in",
    status: "Ready for verification",
  },
  {
    slug: "solace-glass-candle",
    name: "Solace Glass Candle",
    sku: "ZWK-CND-014",
    collection: "Home Atmosphere",
    category: "Home Fragrance",
    material: "Soy wax, glass vessel",
    finish: "Smoked amber glass",
    moq: 200,
    leadTime: "18-22 days",
    priceRange: "$14-$19",
    shortDescription:
      "Premium presentation candle with packaging references for reseller approval workflows.",
    description:
      "A clean-burning candle in a weighted glass jar with a minimalist label area, ideal for brand registry support assets and polished customer merchandising.",
    highlights: [
      "Giftable rigid box available",
      "Consistent vessel profile across batches",
      "Useful for seasonal storefront storytelling",
    ],
    verificationNotes: [
      "Master carton and unit box dimensions documented",
      "Front label art kept in the product folder",
      "Batch photography available for compliance checks",
    ],
    marketplaces: ["Amazon", "Boutique partners", "Direct catalog"],
    dimensions: "3.5 x 3.5 x 4 in",
    status: "Customer favorite",
  },
  {
    slug: "ridge-stainless-bottle",
    name: "Ridge Stainless Bottle",
    sku: "ZWK-BTL-021",
    collection: "Daily Utility",
    category: "Drinkware",
    material: "18/8 stainless steel",
    finish: "Powder-coated charcoal",
    moq: 150,
    leadTime: "14-18 days",
    priceRange: "$16-$23",
    shortDescription:
      "Insulated bottle with strong branding surface and clean dimensional records for listings.",
    description:
      "A double-wall insulated bottle built for daily use, with a broad printable panel and a premium screw-top cap suited to branded collection launches.",
    highlights: [
      "Large printable area for logo placement",
      "Leak-resistant cap with carry loop",
      "Strong hero photography profile",
    ],
    verificationNotes: [
      "Cap, bottom stamp, and packaging assets archived",
      "Dimensions and capacity align with supplier spec sheet",
      "SKU tied to approved production sample images",
    ],
    marketplaces: ["Amazon", "Corporate gifting", "Direct catalog"],
    dimensions: "10.4 x 2.9 in",
    status: "Ready for verification",
  },
  {
    slug: "harbor-ceramic-mug",
    name: "Harbor Ceramic Mug",
    sku: "ZWK-MUG-008",
    collection: "Table Stories",
    category: "Drinkware",
    material: "Stoneware ceramic",
    finish: "Soft speckled glaze",
    moq: 96,
    leadTime: "20-24 days",
    priceRange: "$11-$15",
    shortDescription:
      "Speckled ceramic mug designed for lifestyle sets and visual catalog consistency.",
    description:
      "An artisan-style mug with a broad handle, subtle speckled finish, and a stable profile that supports both ecommerce display and wholesale line sheets.",
    highlights: [
      "Pairs well with bundle merchandising",
      "Stable silhouette for stacked photos",
      "Glaze variation guide available for quality reviews",
    ],
    verificationNotes: [
      "Handle profile photos stored for consistency checks",
      "Packaging insert and barcode reference included",
      "Color label mapping recorded for reorders",
    ],
    marketplaces: ["Amazon", "Gift sets", "Direct catalog"],
    dimensions: "4.1 x 3.4 in",
    status: "Customer favorite",
  },
  {
    slug: "atlas-notebook-set",
    name: "Atlas Notebook Set",
    sku: "ZWK-NBK-032",
    collection: "Studio Desk",
    category: "Stationery",
    material: "Recycled paper, soft-touch cover",
    finish: "Sand and slate duo pack",
    moq: 250,
    leadTime: "10-14 days",
    priceRange: "$9-$13",
    shortDescription:
      "Two-piece notebook set organized for read-only product catalogs and partner verification decks.",
    description:
      "A coordinated pair of soft-cover notebooks designed for brand storytelling, bundle listings, and organized catalog presentation with simple merchandising copy.",
    highlights: [
      "Sold as a branded two-pack",
      "Consistent dimensions for shelf photography",
      "Ideal for launch bundles and gifting pages",
    ],
    verificationNotes: [
      "Front cover art and inside page references stored",
      "Master carton quantity documented for compliance files",
      "Pack count is consistent across all listing assets",
    ],
    marketplaces: ["Amazon", "Corporate gifting", "Direct catalog"],
    dimensions: "8.3 x 5.8 in",
    status: "Ready for verification",
  },
  {
    slug: "ember-travel-pouch",
    name: "Ember Travel Pouch",
    sku: "ZWK-PCH-017",
    collection: "Signature Carry",
    category: "Accessories",
    material: "Recycled nylon",
    finish: "Water-resistant graphite",
    moq: 180,
    leadTime: "16-20 days",
    priceRange: "$13-$17",
    shortDescription:
      "Compact travel pouch archived for accessory lineup reviews and marketplace assortment planning.",
    description:
      "A flexible zip pouch with a smooth water-resistant shell, sized for tech accessories, cosmetics, or bundled kit presentations in a read-only catalog experience.",
    highlights: [
      "Easy to pair with tote and travel sets",
      "Front panel works well for logo placement",
      "Useful add-on item for assortment planning",
    ],
    verificationNotes: [
      "Zipper detail and lining photos stored",
      "Material swatch tied to internal product record",
      "Older approved sample retained in archive",
    ],
    marketplaces: ["Amazon", "Bundle programs", "Direct catalog"],
    dimensions: "9 x 6 x 2.5 in",
    status: "Archive sample",
  },
];

export const categories = Array.from(
  new Set(inventoryItems.map((item) => item.category)),
);

export const inventoryStats = [
  { label: "Catalog items", value: `${inventoryItems.length}` },
  { label: "Verification ready", value: "3" },
  { label: "Collections", value: "5" },
  { label: "Marketplace use", value: "Amazon + B2B" },
];
