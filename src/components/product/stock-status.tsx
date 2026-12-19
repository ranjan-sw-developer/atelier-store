import { getStockState, type StockState } from "@/lib/stock";

const styles: Record<StockState, { dot: string; text: string }> = {
  in_stock: { dot: "bg-success", text: "text-ink" },
  low_stock: { dot: "bg-accent", text: "text-accent" },
  out_of_stock: { dot: "border border-muted", text: "text-muted" },
};

export function stockLabel(stock: number) {
  const state = getStockState(stock);
  if (state === "out_of_stock") return "Out of stock";
  if (state === "low_stock") return `Only ${stock} left`;
  return "In stock";
}

export function StockStatus({ stock }: { stock: number }) {
  const state = getStockState(stock);
  const style = styles[state];

  return (
    <p className={`flex items-center gap-2 text-sm ${style.text}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${style.dot}`} aria-hidden="true" />
      {stockLabel(stock)}
    </p>
  );
}
