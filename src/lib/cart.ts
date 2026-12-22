/**
 * Shopping bag, stored in an httpOnly cookie as { productId, size, quantity } lines,
 * tagged with the owning user's id. Only signed-in users have a bag: a bag cookie
 * belonging to another user (shared device) is ignored, and it is cleared on sign-out.
 * Server-only (reads cookies and the database): client components may import types only.
 *
 * Prices, names and stock are never stored in the cookie — every read joins the
 * lines against fresh (uncached) product rows, so the bag can't drift from the catalog.
 */
import { cookies } from "next/headers";
import { cache } from "react";
import type { Image } from "./sample-data";
import { getProductsForCart, type Product } from "./products";
import { getSession } from "./session";

export const CART_COOKIE_NAME = "atelier_bag";
const COOKIE_NAME = CART_COOKIE_NAME;
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
const MAX_LINES = 50; // keeps the cookie well under the 4 KB limit

/** Per-line cap, independent of stock */
export const MAX_LINE_QUANTITY = 10;

export type StoredLine = { productId: number; size: string | null; quantity: number };

export type CartLine = {
  key: string;
  productId: number;
  slug: string;
  name: string;
  color: string;
  image: Image;
  size: string | null;
  /** Unit price, cents */
  price: number;
  /** Quantity that can actually be bought (clamped to current stock) */
  quantity: number;
  /** Highest quantity this line can be set to, given stock held by other lines */
  maxQuantity: number;
  stock: number;
};

export type Cart = {
  /** Signed-out visitors have no bag */
  signedIn: boolean;
  lines: CartLine[];
  /** Total units across available lines */
  count: number;
  /** Cents */
  subtotal: number;
};

export function lineKey(productId: number, size: string | null) {
  return `${productId}:${size ?? ""}`;
}

function isStoredLine(value: unknown): value is StoredLine {
  if (typeof value !== "object" || value === null) return false;
  const line = value as Record<string, unknown>;
  return (
    Number.isInteger(line.productId) &&
    (line.productId as number) > 0 &&
    (line.size === null || typeof line.size === "string") &&
    Number.isInteger(line.quantity) &&
    (line.quantity as number) > 0
  );
}

type StoredCart = { userId: string; lines: unknown[] };

/** Lines of `userId`'s bag; a cookie written for anyone else reads as empty. */
export async function readStoredLines(userId: string): Promise<StoredLine[]> {
  const raw = (await cookies()).get(COOKIE_NAME)?.value;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Partial<StoredCart> | null;
    if (parsed?.userId !== userId || !Array.isArray(parsed.lines)) return [];
    return parsed.lines.filter(isStoredLine).slice(0, MAX_LINES);
  } catch {
    return [];
  }
}

/** Only callable from a Server Action or Route Handler. */
export async function writeStoredLines(userId: string, lines: StoredLine[]) {
  const store = await cookies();
  if (lines.length === 0) {
    store.delete(COOKIE_NAME);
    return;
  }
  store.set(COOKIE_NAME, JSON.stringify({ userId, lines: lines.slice(0, MAX_LINES) } satisfies StoredCart), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

/** Units of a product held by the bag, optionally ignoring one line. */
export function quantityInBag(lines: StoredLine[], productId: number, exceptKey?: string) {
  return lines
    .filter((line) => line.productId === productId && lineKey(line.productId, line.size) !== exceptKey)
    .reduce((sum, line) => sum + line.quantity, 0);
}

/**
 * Join stored lines with live product data. Stock is shared across a product's
 * sizes, so it is allocated to lines in the order they were added.
 * Deduplicated per request (header count + bag drawer share one query).
 */
export const getCart = cache(async (): Promise<Cart> => {
  const session = await getSession();
  if (!session) return { signedIn: false, lines: [], count: 0, subtotal: 0 };

  const stored = await readStoredLines(session.user.id);
  const products = await getProductsForCart([...new Set(stored.map((line) => line.productId))]);
  const byId = new Map<number, Product>(products.map((product) => [product.id, product]));

  const remaining = new Map<number, number>();
  const allocated = stored.flatMap((line) => {
    const product = byId.get(line.productId);
    if (!product) return []; // product deleted from the catalog
    const left = remaining.get(product.id) ?? Math.max(product.stock, 0);
    const quantity = Math.min(line.quantity, left, MAX_LINE_QUANTITY);
    remaining.set(product.id, left - quantity);
    return [{ line, product, quantity }];
  });

  const lines: CartLine[] = allocated.map(({ line, product, quantity }) => ({
    key: lineKey(product.id, line.size),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    color: product.color,
    image: product.image,
    size: line.size,
    price: product.price,
    quantity,
    maxQuantity: Math.min(MAX_LINE_QUANTITY, quantity + (remaining.get(product.id) ?? 0)),
    stock: product.stock,
  }));

  return {
    signedIn: true,
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
  };
});
