/**
 * Seeds the sample catalog. Safe to rerun: existing slugs are left untouched.
 * Run with `npm run db:seed` (Node strips the types; relative imports need extensions).
 */
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { unsplash } from "../lib/sample-data.ts";
import { categories, products } from "./catalog-schema.ts";

/** Zoomed detail crop of an Unsplash photo (imgix focal-point params), 4:5 */
const detail = (id: string, x: number, y: number, zoom: number) =>
  `https://images.unsplash.com/photo-${id}?fit=crop&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&w=1600&h=2000`;

const apparelSizes = ["XS", "S", "M", "L", "XL"];
const shoeSizes = ["36", "37", "38", "39", "40", "41", "42"];

type SeedProduct = Omit<typeof products.$inferInsert, "categoryId" | "createdAt"> & {
  categorySlug: string;
};

const sampleCategories = [
  { slug: "bags", name: "Bags" },
  { slug: "outerwear", name: "Outerwear" },
  { slug: "ready-to-wear", name: "Ready-to-Wear" },
  { slug: "eyewear", name: "Eyewear" },
  { slug: "knitwear", name: "Knitwear" },
  { slug: "shoes", name: "Shoes" },
  { slug: "jewelry", name: "Jewelry" },
];

/** Newest first */
const sampleProducts: SeedProduct[] = [
  {
    slug: "woven-leather-tote",
    name: "Woven Leather Tote",
    categorySlug: "bags",
    price: 248000,
    stock: 3,
    color: "Cognac",
    badge: "New",
    imageSrc: unsplash("1598532163257-ae3c6b2524b6"),
    imageAlt: "Cognac woven leather tote with a gold chain strap",
    gallery: [
      { src: detail("1598532163257-ae3c6b2524b6", 0.33, 0.6, 2.6), alt: "Close-up of the gold chain strap" },
      { src: detail("1598532163257-ae3c6b2524b6", 0.7, 0.64, 2.6), alt: "Detail of the hand-woven leather" },
    ],
    description:
      "Wide strips of soft nappa leather, hand-woven into a slouchy, unstructured tote. A detachable gold-tone chain lets it be carried by hand or on the shoulder.",
    details: [
      "Hand-woven nappa leather, unlined",
      "Detachable gold-tone chain strap",
      "Magnetic closure",
      "W 42 × H 30 × D 12 cm",
      "Made in Italy",
    ],
  },
  {
    slug: "leather-biker-jacket",
    name: "Leather Biker Jacket",
    categorySlug: "outerwear",
    price: 365000,
    stock: 12,
    color: "Black",
    imageSrc: unsplash("1521223890158-f9f7c3d5d504"),
    imageAlt: "Black leather biker jacket worn open over a black T-shirt",
    gallery: [
      { src: detail("1521223890158-f9f7c3d5d504", 0.35, 0.3, 2), alt: "Close-up of the notched lapel and leather grain" },
      { src: detail("1521223890158-f9f7c3d5d504", 0.82, 0.35, 2), alt: "Detail of the asymmetric zip" },
    ],
    description:
      "Cut from supple lambskin that softens with wear, this biker jacket keeps a close, cropped fit with an asymmetric front zip and notched lapels.",
    details: [
      "100% lambskin leather, cupro lining",
      "Asymmetric zip fastening",
      "Zipped cuffs and pockets",
      "Regular fit, cropped at the hip",
      "Specialist leather clean only",
    ],
    sizes: apparelSizes,
  },
  {
    slug: "silk-cargo-trouser",
    name: "Silk Cargo Trouser",
    categorySlug: "ready-to-wear",
    price: 98000,
    stock: 0,
    color: "Blush",
    imageSrc: unsplash("1594633312681-425c7b97ccd1"),
    imageAlt: "Blush silk cargo trousers with cuffed ankles",
    gallery: [
      { src: detail("1594633312681-425c7b97ccd1", 0.5, 0.25, 2.2), alt: "Detail of the patch pockets" },
      { src: detail("1594633312681-425c7b97ccd1", 0.38, 0.75, 2.2), alt: "Detail of the cuffed ankle" },
    ],
    description:
      "Utility proportions rendered in fluid washed silk. A high waist, patch pockets and elasticated cuffs give the trouser an easy, relaxed drape.",
    details: [
      "100% washed silk",
      "High rise with concealed zip",
      "Patch pockets with snap flaps",
      "Elasticated ankle cuffs",
      "Dry clean only",
    ],
    sizes: apparelSizes,
  },
  {
    slug: "round-metal-sunglasses",
    name: "Round Metal Sunglasses",
    categorySlug: "eyewear",
    price: 46000,
    stock: 25,
    color: "Gold / Green",
    imageSrc: unsplash("1511499767150-a48a237f0083"),
    imageAlt: "Gold round-frame sunglasses with green lenses",
    gallery: [
      { src: detail("1511499767150-a48a237f0083", 0.29, 0.53, 2.8), alt: "Close-up of the green lens" },
      { src: detail("1511499767150-a48a237f0083", 0.41, 0.53, 3.2), alt: "Detail of the bridge" },
    ],
    description:
      "A slender round frame in lightweight gold-tone metal with mineral glass lenses. Adjustable nose pads keep the fit comfortable all day.",
    details: [
      "Gold-tone metal frame",
      "Green mineral glass lenses, 100% UV protection",
      "Adjustable nose pads",
      "Includes leather case and cloth",
    ],
  },
  {
    slug: "fringed-knit-poncho",
    name: "Fringed Knit Poncho",
    categorySlug: "knitwear",
    price: 128000,
    stock: 1,
    color: "Ivory",
    badge: "New",
    imageSrc: unsplash("1434389677669-e08b4cac3105"),
    imageAlt: "Ivory open-knit poncho with fringed hem on a hanger",
    gallery: [
      { src: detail("1434389677669-e08b4cac3105", 0.5, 0.45, 2.2), alt: "Detail of the open knit" },
      { src: detail("1434389677669-e08b4cac3105", 0.5, 0.85, 2.2), alt: "Detail of the fringed hem" },
    ],
    description:
      "Hand-knitted in an airy open stitch, this poncho layers easily over summer dresses and finishes in a long, hand-knotted fringe.",
    details: [
      "70% cotton, 30% linen",
      "Hand-knitted open stitch",
      "Hand-knotted fringe",
      "One size",
      "Hand wash cold, dry flat",
    ],
  },
  {
    slug: "panelled-leather-sneaker",
    name: "Panelled Leather Sneaker",
    categorySlug: "shoes",
    price: 79000,
    stock: 8,
    color: "Multicolor",
    imageSrc: unsplash("1560769629-975ec94e6a86"),
    imageAlt: "Multicolor panelled sneakers on a white plinth",
    gallery: [
      { src: detail("1560769629-975ec94e6a86", 0.3, 0.34, 2), alt: "Detail of the suede panels" },
      { src: detail("1560769629-975ec94e6a86", 0.62, 0.65, 2), alt: "Detail of the sculpted sole" },
    ],
    description:
      "A low-top sneaker built from overlapping panels of leather and suede in tonal shades, set on a lightweight sculpted rubber sole.",
    details: [
      "Calf leather and suede upper",
      "Leather lining and insole",
      "Rubber sole",
      "True to size",
      "Made in Portugal",
    ],
    sizes: shoeSizes,
  },
  {
    slug: "crystal-drop-earrings",
    name: "Crystal Drop Earrings",
    categorySlug: "jewelry",
    price: 64000,
    stock: 6,
    color: "Silver / Sapphire",
    imageSrc: unsplash("1535632066927-ab7c9ab60908"),
    imageAlt: "Crystal and sapphire drop earrings on a monstera leaf",
    gallery: [
      { src: detail("1535632066927-ab7c9ab60908", 0.5, 0.43, 2.4), alt: "Close-up of a sapphire-blue stone" },
      { src: detail("1535632066927-ab7c9ab60908", 0.37, 0.62, 2.4), alt: "Detail of the crystal setting" },
    ],
    description:
      "Statement drops with a sapphire-blue centre stone framed by hand-set crystals. Lightweight enough for evening-to-late wear.",
    details: [
      "Rhodium-plated brass",
      "Glass crystals and synthetic sapphire",
      "Post-back fastening",
      "Drop length 5.5 cm",
    ],
  },
  {
    slug: "sculpted-gold-hoops",
    name: "Sculpted Gold Hoops",
    categorySlug: "jewelry",
    price: 52000,
    stock: 2,
    color: "Gold",
    badge: "Limited",
    imageSrc: unsplash("1617038260897-41a1f14a8ca0"),
    imageAlt: "Chunky twisted gold hoop earrings on stone",
    gallery: [
      { src: detail("1617038260897-41a1f14a8ca0", 0.76, 0.38, 2.2), alt: "Close-up of the twisted hoop" },
      { src: detail("1617038260897-41a1f14a8ca0", 0.53, 0.66, 2.2), alt: "Detail of the polished gold finish" },
    ],
    description:
      "Chunky, twisted hoops cast in recycled sterling silver and finished in a thick layer of 18k gold. Made in a limited run.",
    details: [
      "18k gold vermeil on recycled sterling silver",
      "Hinged click fastening",
      "Diameter 2.2 cm",
      "Limited edition",
    ],
  },
];

async function seed() {
  config({ path: [".env.local", ".env"] });
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  const db = drizzle({ client: neon(process.env.DATABASE_URL) });

  await db.insert(categories).values(sampleCategories).onConflictDoNothing({ target: categories.slug });
  const categoryIds = new Map(
    (await db.select().from(categories)).map((category) => [category.slug, category.id]),
  );

  // Staggered by a minute so "newest first" keeps the order above
  const now = Date.now();
  const rows = sampleProducts.map(({ categorySlug, ...product }, index) => {
    const categoryId = categoryIds.get(categorySlug);
    if (categoryId === undefined) throw new Error(`Unknown category: ${categorySlug}`);
    return { ...product, categoryId, createdAt: new Date(now - index * 60_000) };
  });
  const inserted = await db
    .insert(products)
    .values(rows)
    .onConflictDoNothing({ target: products.slug })
    .returning({ id: products.id });

  console.log(`Seeded ${inserted.length} new products (${rows.length - inserted.length} already existed).`);
}

await seed();
