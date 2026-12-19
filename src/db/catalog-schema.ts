import { sql } from "drizzle-orm";
import { check, index, integer, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import type { Image } from "../lib/sample-data";

export const categories = pgTable("categories", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  slug: text().notNull().unique(),
  name: text().notNull(),
});

export const products = pgTable(
  "products",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    categoryId: integer("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    slug: text().notNull().unique(),
    name: text().notNull(),
    description: text().notNull(),
    color: text().notNull(),
    /** Minor units (cents) */
    price: integer().notNull(),
    /** Units available across all sizes */
    stock: integer().notNull().default(0),
    badge: text(),
    imageSrc: text("image_src").notNull(),
    imageAlt: text("image_alt").notNull(),
    /** Additional images (the main image is always shown first) */
    gallery: jsonb().$type<Image[]>().notNull().default([]),
    details: text().array().notNull().default([]),
    /** Display labels only; empty = no size selector */
    sizes: text().array().notNull().default([]),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("products_category_id_idx").on(table.categoryId),
    check("products_price_non_negative", sql`${table.price} >= 0`),
    check("products_stock_non_negative", sql`${table.stock} >= 0`),
  ],
);
