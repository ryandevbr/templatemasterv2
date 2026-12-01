import type { Product } from "@/data/catalog";

export interface CartItem { id: string; size: string; qty: number }

/** Preço efetivo: aluguel usa rental_price; promoção usa sale_price. */
export function unitPrice(p: Product): number {
  if (p.listing_type === "rental" && p.rental_price != null) return p.rental_price;
  if (p.is_on_sale && p.sale_price != null) return p.sale_price;
  return p.price;
}

export function couponPercent(code: string, coupons: Record<string, number>): number {
  return coupons[code.trim().toUpperCase()] ?? 0;
}

export function cartTotals(items: CartItem[], products: Product[], percent: number) {
  const subtotal = items.reduce((s, it) => {
    const p = products.find((x) => x.id === it.id);
    return p ? s + unitPrice(p) * it.qty : s;
  }, 0);
  const discount = Math.round(subtotal * percent) / 100;
  return { subtotal, discount, total: subtotal - discount };
}

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Texto preto ou branco conforme luminância da cor hex. */
export function readableOn(hex: string): "light" | "dark" {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
  return L > 0.45 ? "dark" : "light";
}
