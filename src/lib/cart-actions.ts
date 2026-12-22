"use server";

/**
 * Bag mutations. Arguments come from the client, so everything is re-validated
 * against fresh product data. Setting the cookie makes Next.js re-render the
 * route's dynamic parts (header count, bag drawer) in the same round trip.
 * Every action requires a signed-in user.
 */
import { MAX_LINE_QUANTITY, lineKey, quantityInBag, readStoredLines, writeStoredLines } from "./cart";
import { getProductsForCart } from "./products";
import { getSession } from "./session";

export type CartActionResult =
  | { ok: true }
  | { ok: false; error: string; code?: "UNAUTHENTICATED" };

const signInRequired = {
  ok: false,
  error: "Please sign in to add pieces to your bag.",
  code: "UNAUTHENTICATED",
} as const satisfies CartActionResult;

async function getUserId() {
  return (await getSession())?.user.id ?? null;
}

const isId = (value: unknown): value is number => Number.isInteger(value) && (value as number) > 0;
const isSize = (value: unknown): value is string | null => value === null || typeof value === "string";

async function getLiveProduct(productId: number) {
  const [product] = await getProductsForCart([productId]);
  return product;
}

export async function addToCart(productId: number, size: string | null, quantity = 1): Promise<CartActionResult> {
  if (!isId(productId) || !isSize(size) || !isId(quantity)) {
    return { ok: false, error: "Something went wrong. Please try again." };
  }

  const userId = await getUserId();
  if (!userId) return signInRequired;

  const product = await getLiveProduct(productId);
  if (!product) return { ok: false, error: "This piece is no longer available." };

  if (product.sizes.length > 0) {
    if (!size || !product.sizes.includes(size)) return { ok: false, error: "Please select a size." };
  } else {
    size = null;
  }

  const lines = await readStoredLines(userId);
  const held = quantityInBag(lines, product.id);
  const available = product.stock - held;

  if (product.stock <= 0) return { ok: false, error: "This piece has just sold out." };
  if (available < quantity) {
    return {
      ok: false,
      error: `Only ${product.stock} available, and ${held === 1 ? "it's" : `all ${held} are`} already in your bag.`,
    };
  }

  const key = lineKey(product.id, size);
  const existing = lines.find((line) => lineKey(line.productId, line.size) === key);

  if (existing) {
    if (existing.quantity + quantity > MAX_LINE_QUANTITY) {
      return { ok: false, error: `You can add up to ${MAX_LINE_QUANTITY} of each piece.` };
    }
    existing.quantity += quantity;
  } else {
    lines.push({ productId: product.id, size, quantity });
  }

  await writeStoredLines(userId, lines);
  return { ok: true };
}

/** Set a line's quantity, clamped to what's in stock. 0 removes the line. */
export async function updateCartLine(productId: number, size: string | null, quantity: number): Promise<CartActionResult> {
  if (!isId(productId) || !isSize(size) || !Number.isInteger(quantity) || quantity < 0) {
    return { ok: false, error: "Something went wrong. Please try again." };
  }

  const userId = await getUserId();
  if (!userId) return signInRequired;

  const key = lineKey(productId, size);
  const lines = await readStoredLines(userId);
  const line = lines.find((item) => lineKey(item.productId, item.size) === key);
  if (!line) return { ok: true }; // already gone (e.g. removed in another tab)

  const product = await getLiveProduct(productId);
  const max = product
    ? Math.min(MAX_LINE_QUANTITY, product.stock - quantityInBag(lines, productId, key))
    : 0;
  const next = Math.min(quantity, Math.max(max, 0));

  await writeStoredLines(
    userId,
    next > 0
      ? lines.map((item) => (item === line ? { ...item, quantity: next } : item))
      : lines.filter((item) => item !== line),
  );

  return next < quantity ? { ok: false, error: `Only ${Math.max(max, 0)} available.` } : { ok: true };
}

export async function removeCartLine(productId: number, size: string | null): Promise<CartActionResult> {
  return updateCartLine(productId, size, 0);
}
