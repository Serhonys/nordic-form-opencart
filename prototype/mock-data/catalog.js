/**
 * NORDIC FORM — shared mock catalog (Stage 4 HTML store)
 * Demo prices are UI-only; production must use server/tax/currency authority.
 */
(function (global) {
  "use strict";

  const ph = (label, hue) =>
    `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="hsl(${hue},18%,88%)"/><stop offset="1" stop-color="hsl(${hue},12%,78%)"/>
        </linearGradient></defs>
        <rect width="800" height="1000" fill="url(#g)"/>
        <text x="40" y="920" font-family="ui-monospace,monospace" font-size="28" fill="#111" fill-opacity=".45">${label}</text>
      </svg>`
    )}`;

  const CATEGORIES = [
    {
      id: "lounge",
      name: "Lounge",
      slug: "lounge",
      count: 8,
      children: [
        { id: "lounge-chairs", name: "Lounge chairs", slug: "lounge-chairs", count: 5 },
        { id: "ottomans", name: "Ottomans", slug: "ottomans", count: 3 },
      ],
    },
    {
      id: "tables",
      name: "Tables",
      slug: "tables",
      count: 6,
      children: [
        { id: "side-tables", name: "Side tables", slug: "side-tables", count: 3 },
        { id: "dining", name: "Dining", slug: "dining", count: 3 },
      ],
    },
    {
      id: "lighting",
      name: "Lighting",
      slug: "lighting",
      count: 5,
      children: [
        { id: "floor", name: "Floor", slug: "floor", count: 2 },
        { id: "table-lamps", name: "Table lamps", slug: "table-lamps", count: 3 },
      ],
    },
    {
      id: "storage",
      name: "Storage",
      slug: "storage",
      count: 4,
      children: [
        { id: "shelving", name: "Shelving", slug: "shelving", count: 2 },
        { id: "sideboards", name: "Sideboards", slug: "sideboards", count: 2 },
      ],
    },
    { id: "outdoor", name: "Outdoor", slug: "outdoor", count: 3, children: [] },
    { id: "archive", name: "Archive %", slug: "archive", count: 4, sale: true, children: [] },
  ];

  const MANUFACTURERS = [
    { id: "nf", name: "NORDIC FORM", slug: "nordic-form", count: 12 },
    { id: "aura", name: "AURA Atelier", slug: "aura", count: 4 },
    { id: "sora", name: "SORA Works", slug: "sora", count: 3 },
    { id: "halo", name: "HALO Light", slug: "halo", count: 3 },
    { id: "line", name: "LINE Studio", slug: "line", count: 2 },
  ];

  const PRODUCTS = [
    {
      id: "aero-04",
      sku: "NF-AERO-04",
      name: "AERO 04 Lounge",
      slug: "aero-04",
      category: "lounge-chairs",
      categories: ["lounge", "lounge-chairs"],
      manufacturer: "nf",
      price: 89000,
      oldPrice: 108500,
      specialPct: 18,
      stock: true,
      stockText: "Ships today",
      qty: 12,
      featured: true,
      newest: true,
      special: true,
      rating: 4.8,
      reviews: 24,
      short: "Architectural lounge chair. Quiet comfort, solid oak frame.",
      description:
        "Philosophy of quiet comfort — multi-density latex, goose down, FSC timber. Designed as a continuous silhouette without assembly kits.",
      attrs: {
        Seat: "41 cm",
        Load: "145 kg",
        Weight: "16.8 kg",
        Cycles: "85 000+",
        Wood: "FSC oak / walnut",
      },
      dims: { w: 78, d: 84, h: 76 },
      images: [
        { src: ph("AERO 04 · studio", 35), cat: "studio" },
        { src: ph("AERO 04 · detail", 25), cat: "detail" },
        { src: ph("AERO 04 · interior", 40), cat: "interior" },
        { src: ph("AERO 04 · side", 30), cat: "studio" },
        { src: ph("AERO 04 · back", 28), cat: "detail" },
      ],
      options: {
        fabric: {
          type: "radio-image",
          name: "Fabric",
          required: true,
          values: [
            { id: "ivory", name: "Ivory bouclé", delta: 0, swatch: "#f0ebe3", tint: "sepia(0.08)" },
            { id: "sand", name: "Sand bouclé", delta: 0, swatch: "#d6c3a8", tint: "sepia(0.2)" },
            { id: "graphite", name: "Graphite bouclé", delta: 4000, swatch: "#4a4a4a", tint: "grayscale(0.4)" },
            { id: "moss", name: "Moss bouclé", delta: 4000, swatch: "#5c6b4a", tint: "hue-rotate(40deg)" },
            { id: "cognac", name: "Cognac leather", delta: 18000, swatch: "#6b3f2a", tint: "saturate(1.2)" },
            { id: "ink-leather", name: "Ink leather", delta: 18000, swatch: "#1f1f1f", tint: "contrast(1.1)" },
          ],
        },
        frame: {
          type: "radio",
          name: "Frame",
          required: true,
          values: [
            { id: "oak", name: "Bleached oak", delta: 0 },
            { id: "walnut", name: "Walnut", delta: 4500 },
            { id: "black", name: "Black stained", delta: 2000 },
            { id: "brass", name: "Brass-capped", delta: 9500 },
          ],
        },
        size: {
          type: "select",
          name: "Size",
          required: true,
          values: [
            { id: "standard", name: "Standard", delta: 0, dims: { w: 78, d: 84, h: 76 } },
            { id: "wide", name: "Lounge Wide", delta: 11000, dims: { w: 88, d: 90, h: 76 } },
            { id: "high", name: "High Back", delta: 14000, dims: { w: 78, d: 86, h: 92 } },
          ],
        },
        extras: {
          type: "checkbox",
          name: "Extras",
          required: false,
          values: [
            { id: "ottoman", name: "Matching ottoman", delta: 19500 },
            { id: "lumbar", name: "Lumbar cushion", delta: 4200 },
            { id: "impreg", name: "Fabric impregnation", delta: 2500 },
            { id: "warranty", name: "Extended warranty +3y", delta: 3900 },
          ],
        },
        engraving: {
          type: "text",
          name: "Engraving",
          required: false,
          placeholder: "Initials (optional)",
        },
        file: {
          type: "file",
          name: "Moodboard",
          required: false,
        },
        date: {
          type: "date",
          name: "Preferred delivery week",
          required: false,
        },
        qty_box: {
          type: "text",
          name: "Notes for workshop",
          required: false,
        },
      },
      related: ["ottoman-04", "sora-side", "halo-floor", "line-shelf"],
      tags: ["lounge", "oak", "boucle"],
    },
    {
      id: "ottoman-04",
      sku: "NF-OTT-04",
      name: "AERO Ottoman",
      slug: "aero-ottoman",
      category: "ottomans",
      categories: ["lounge", "ottomans"],
      manufacturer: "nf",
      price: 19500,
      oldPrice: null,
      stock: true,
      stockText: "In stock",
      qty: 20,
      featured: true,
      newest: false,
      special: false,
      rating: 4.6,
      reviews: 9,
      short: "Companion ottoman for AERO 04.",
      description: "Same bouclé language, solid oak feet, soft-close comfort.",
      attrs: { Height: "42 cm", Wood: "Oak" },
      images: [{ src: ph("Ottoman", 32), cat: "studio" }],
      options: {
        fabric: {
          type: "radio-image",
          name: "Fabric",
          required: true,
          values: [
            { id: "ivory", name: "Ivory", delta: 0, swatch: "#f0ebe3" },
            { id: "sand", name: "Sand", delta: 0, swatch: "#d6c3a8" },
          ],
        },
      },
      related: ["aero-04"],
      tags: ["ottoman"],
    },
    {
      id: "sora-side",
      sku: "NF-TBL-02",
      name: "SORA Side Table",
      slug: "sora-side",
      category: "side-tables",
      categories: ["tables", "side-tables"],
      manufacturer: "sora",
      price: 21000,
      oldPrice: 24000,
      stock: true,
      stockText: "In stock",
      qty: 8,
      featured: true,
      newest: true,
      special: true,
      rating: 4.5,
      reviews: 6,
      short: "Slim oak top, steel column.",
      description: "Compact companion table for lounge compositions.",
      attrs: { Diameter: "42 cm", Height: "50 cm" },
      images: [{ src: ph("SORA", 50), cat: "studio" }],
      options: {
        finish: {
          type: "select",
          name: "Finish",
          required: true,
          values: [
            { id: "oak", name: "Oak", delta: 0 },
            { id: "walnut", name: "Walnut", delta: 2500 },
          ],
        },
      },
      related: ["aero-04", "halo-floor"],
      tags: ["table"],
    },
    {
      id: "halo-floor",
      sku: "NF-LMP-11",
      name: "HALO Floor Lamp",
      slug: "halo-floor",
      category: "floor",
      categories: ["lighting", "floor"],
      manufacturer: "halo",
      price: 34000,
      oldPrice: null,
      stock: false,
      stockText: "Pre-order · 3 weeks",
      qty: 0,
      featured: true,
      newest: false,
      special: false,
      rating: 4.9,
      reviews: 11,
      short: "Diffused dome, powder-coated stem.",
      description: "Architectural floor light with dimmable LED.",
      attrs: { Height: "158 cm", Bulb: "LED 12W" },
      images: [{ src: ph("HALO", 210), cat: "studio" }],
      options: {
        color: {
          type: "radio",
          name: "Color",
          required: true,
          values: [
            { id: "bone", name: "Bone", delta: 0 },
            { id: "graphite", name: "Graphite", delta: 0 },
          ],
        },
      },
      related: ["aero-04", "sora-side"],
      tags: ["lamp"],
    },
    {
      id: "line-shelf",
      sku: "NF-SH-07",
      name: "LINE Open Shelf",
      slug: "line-shelf",
      category: "shelving",
      categories: ["storage", "shelving"],
      manufacturer: "line",
      price: 52000,
      oldPrice: 58000,
      stock: true,
      stockText: "In stock",
      qty: 4,
      featured: false,
      newest: true,
      special: true,
      rating: 4.4,
      reviews: 3,
      short: "Three-bay oak shelf, brass pins.",
      description: "Modular bay system for living rooms and studios.",
      attrs: { Width: "180 cm", Depth: "32 cm" },
      images: [{ src: ph("LINE", 20), cat: "studio" }],
      options: {
        width: {
          type: "select",
          name: "Width",
          required: true,
          values: [
            { id: "140", name: "140 cm", delta: 0 },
            { id: "180", name: "180 cm", delta: 8000 },
            { id: "220", name: "220 cm", delta: 15000 },
          ],
        },
      },
      related: ["aura-sideboard"],
      tags: ["storage"],
    },
    {
      id: "aura-sideboard",
      sku: "NF-SB-03",
      name: "AURA Sideboard",
      slug: "aura-sideboard",
      category: "sideboards",
      categories: ["storage", "sideboards"],
      manufacturer: "aura",
      price: 76000,
      oldPrice: null,
      stock: true,
      stockText: "In stock",
      qty: 3,
      featured: true,
      newest: false,
      special: false,
      rating: 4.7,
      reviews: 5,
      short: "Fluted doors, soft-close drawers.",
      description: "Long low sideboard for media and dining rooms.",
      attrs: { Width: "200 cm", Height: "72 cm" },
      images: [{ src: ph("AURA", 15), cat: "studio" }],
      options: {
        wood: {
          type: "radio",
          name: "Wood",
          required: true,
          values: [
            { id: "oak", name: "Oak", delta: 0 },
            { id: "walnut", name: "Walnut", delta: 9000 },
          ],
        },
      },
      related: ["line-shelf"],
      tags: ["sideboard"],
    },
    {
      id: "dining-oval",
      sku: "NF-DN-01",
      name: "OVAL Dining Table",
      slug: "oval-dining",
      category: "dining",
      categories: ["tables", "dining"],
      manufacturer: "nf",
      price: 98000,
      oldPrice: 112000,
      stock: true,
      stockText: "In stock",
      qty: 2,
      featured: false,
      newest: true,
      special: true,
      rating: 4.6,
      reviews: 4,
      short: "Oval oak top for six.",
      description: "Quiet dining table with sculpted legs.",
      attrs: { Seats: "6", Length: "200 cm" },
      images: [{ src: ph("OVAL", 45), cat: "studio" }],
      options: {
        length: {
          type: "select",
          name: "Length",
          required: true,
          values: [
            { id: "180", name: "180 cm", delta: 0 },
            { id: "200", name: "200 cm", delta: 12000 },
            { id: "240", name: "240 cm", delta: 22000 },
          ],
        },
      },
      related: ["sora-side"],
      tags: ["dining"],
    },
    {
      id: "table-lamp-orb",
      sku: "NF-LMP-03",
      name: "ORB Table Lamp",
      slug: "orb-lamp",
      category: "table-lamps",
      categories: ["lighting", "table-lamps"],
      manufacturer: "halo",
      price: 16800,
      oldPrice: null,
      stock: true,
      stockText: "In stock",
      qty: 15,
      featured: false,
      newest: true,
      special: false,
      rating: 4.3,
      reviews: 7,
      short: "Handblown glass orb.",
      description: "Warm ambient table lamp for desks and nightstands.",
      attrs: { Height: "32 cm" },
      images: [{ src: ph("ORB", 200), cat: "studio" }],
      options: {},
      related: ["halo-floor"],
      tags: ["lamp"],
    },
    {
      id: "outdoor-bench",
      sku: "NF-OUT-02",
      name: "PIER Outdoor Bench",
      slug: "pier-bench",
      category: "outdoor",
      categories: ["outdoor"],
      manufacturer: "nf",
      price: 41000,
      oldPrice: 45000,
      stock: true,
      stockText: "In stock",
      qty: 6,
      featured: false,
      newest: false,
      special: true,
      rating: 4.2,
      reviews: 2,
      short: "Teak outdoor bench.",
      description: "Weathered teak, stainless hardware.",
      attrs: { Length: "150 cm" },
      images: [{ src: ph("PIER", 80), cat: "studio" }],
      options: {},
      related: [],
      tags: ["outdoor"],
    },
    {
      id: "archive-chair",
      sku: "NF-ARC-01",
      name: "Archive Lounge (last units)",
      slug: "archive-lounge",
      category: "archive",
      categories: ["archive", "lounge"],
      manufacturer: "aura",
      price: 54000,
      oldPrice: 72000,
      stock: true,
      stockText: "3 left",
      qty: 3,
      featured: false,
      newest: false,
      special: true,
      rating: 4.1,
      reviews: 8,
      short: "Discontinued series — final stock.",
      description: "Archive collection lounge at clearance pricing.",
      attrs: {},
      images: [{ src: ph("ARCHIVE", 0), cat: "studio" }],
      options: {},
      related: ["aero-04"],
      tags: ["sale"],
    },
  ];

  const REVIEWS = [
    { id: 1, productId: "aero-04", author: "Elena M.", rating: 5, text: "Quiet silhouette, excellent fabric hand.", date: "2026-10-12" },
    { id: 2, productId: "aero-04", author: "Igor K.", rating: 5, text: "Dimensions match the blueprint exactly.", date: "2026-09-03" },
    { id: 3, productId: "aero-04", author: "Sofia R.", rating: 4, text: "Delivery was careful. Wanted wider sooner.", date: "2026-08-21" },
    { id: 4, productId: "halo-floor", author: "Mark T.", rating: 5, text: "Beautiful diffusion, no glare.", date: "2026-07-14" },
  ];

  const INFO_PAGES = [
    { id: "about", slug: "about", title: "About NORDIC FORM", body: "Architectural furniture studio. Materials first, quiet forms, long service life." },
    { id: "delivery", slug: "delivery", title: "Delivery & assembly", body: "Free shipping from 50 000 ₽. White-glove options in major cities. Promo NORDIC10." },
    { id: "returns", slug: "returns", title: "Returns", body: "14-day return for unused items in original packaging. Custom finishes are final sale." },
    { id: "privacy", slug: "privacy", title: "Privacy", body: "We store only order and account data required for fulfillment. Demo store — no real processing." },
    { id: "terms", slug: "terms", title: "Terms", body: "Demo HTML storefront for theme design. Prices shown are illustrative." },
  ];

  const BLOG = [
    {
      id: "quiet-comfort",
      slug: "quiet-comfort",
      title: "Quiet comfort as a design brief",
      category: "Journal",
      date: "2026-11-02",
      excerpt: "How AERO 04 balances posture, fabric cycles, and a continuous frame.",
      body: "We prototype seating as architecture: load paths first, then textile.",
      image: ph("Journal", 25),
    },
    {
      id: "oak-finishes",
      slug: "oak-finishes",
      title: "Oak finishes in north light",
      category: "Materials",
      date: "2026-10-18",
      excerpt: "Bleached vs walnut — how daylight shifts the reading of grain.",
      body: "Finish samples photographed under diffuse north light.",
      image: ph("Materials", 40),
    },
    {
      id: "room-compositions",
      slug: "room-compositions",
      title: "Room compositions for small apartments",
      category: "Spaces",
      date: "2026-09-30",
      excerpt: "Lounge + side table + orb lamp — a three-piece set that still breathes.",
      body: "Scale diagrams for 18–28 m² living rooms.",
      image: ph("Spaces", 55),
    },
  ];

  const USPS = [
    { title: "Free delivery", text: "From 50 000 ₽ across mainland routes" },
    { title: "FSC timber", text: "Documented oak and walnut sources" },
    { title: "White-glove", text: "Optional in-room placement" },
    { title: "Workshop support", text: "Option advice before you order" },
  ];

  const FILTERS = {
    materials: ["Bouclé", "Leather", "Oak", "Walnut", "Steel", "Glass"],
    availability: ["In stock", "Pre-order"],
    price: { min: 15000, max: 120000 },
  };

  const NFCatalog = {
    categories: CATEGORIES,
    manufacturers: MANUFACTURERS,
    products: PRODUCTS,
    reviews: REVIEWS,
    info: INFO_PAGES,
    blog: BLOG,
    usps: USPS,
    filters: FILTERS,
    ph,
    getProduct(idOrSlug) {
      return PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null;
    },
    byCategory(slug) {
      if (!slug) return PRODUCTS.slice();
      return PRODUCTS.filter(
        (p) => p.category === slug || (p.categories && p.categories.includes(slug))
      );
    },
    byManufacturer(slug) {
      const m = MANUFACTURERS.find((x) => x.slug === slug || x.id === slug);
      if (!m) return [];
      return PRODUCTS.filter((p) => p.manufacturer === m.id);
    },
    featured() {
      return PRODUCTS.filter((p) => p.featured);
    },
    newest() {
      return PRODUCTS.filter((p) => p.newest);
    },
    specials() {
      return PRODUCTS.filter((p) => p.special || p.oldPrice);
    },
    search(q) {
      const s = String(q || "")
        .trim()
        .toLowerCase();
      if (!s) return [];
      return PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(s) ||
          p.sku.toLowerCase().includes(s) ||
          (p.tags || []).some((t) => t.includes(s))
      );
    },
    relatedOf(product) {
      if (!product) return [];
      return (product.related || []).map((id) => this.getProduct(id)).filter(Boolean);
    },
  };

  global.NFCatalog = NFCatalog;
})(typeof window !== "undefined" ? window : globalThis);
