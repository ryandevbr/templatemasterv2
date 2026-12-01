import { Gift, Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { STORE_CONFIG, getWhatsappUrl } from "@/config/store.config";
import { PRODUCTS } from "@/data/catalog";
import { brl, cartTotals, couponPercent, unitPrice } from "@/lib/cart-math";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty } = useStore();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const pct = applied ? couponPercent(applied, STORE_CONFIG.coupons) : 0;
  const t = cartTotals(cart, PRODUCTS, pct);
  const goal = STORE_CONFIG.giftThreshold;
  const progress = Math.min(100, (t.subtotal / goal) * 100);

  const apply = () => {
    if (couponPercent(code, STORE_CONFIG.coupons) > 0) { setApplied(code.trim().toUpperCase()); toast.success("Cupom aplicado!"); }
    else toast.error("Cupom inválido");
  };
  const checkout = () => {
    const lines = cart.map((it) => {
      const p = PRODUCTS.find((x) => x.id === it.id);
      return p ? `• ${it.qty}x ${p.name} (Tam. ${it.size}) — ${brl(unitPrice(p) * it.qty)}` : "";
    });
    const msg = [
      `Olá, ${STORE_CONFIG.name}! Gostaria de finalizar meu pedido:`, "", ...lines, "",
      `Subtotal: ${brl(t.subtotal)}`,
      ...(pct ? [`Cupom ${applied} (-${pct}%): -${brl(t.discount)}`] : []),
      ...(t.subtotal >= goal ? [`🎁 ${STORE_CONFIG.giftLabel} desbloqueado`] : []),
      `*Total estimado: ${brl(t.total)}*`,
      ...(name ? ["", `Nome: ${name}`] : []),
      ...(city ? [`Cidade/CEP: ${city}`] : []),
    ].join("\n");
    window.open(getWhatsappUrl(msg), "_blank");
  };

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <div className="border-b border-border p-5">
          <SheetTitle className="font-display text-2xl font-medium">Minha Sacola</SheetTitle>
          <div className="mt-4 rounded-lg bg-surface p-3">
            <p className="flex items-center gap-2 text-xs text-foreground"><Gift className="size-4 text-primary" />
              {t.subtotal >= goal ? <span><b>{STORE_CONFIG.giftLabel}</b> desbloqueado! 🎉</span> : <span>Faltam <b>{brl(goal - t.subtotal)}</b> para ganhar um {STORE_CONFIG.giftLabel.toLowerCase()} (acima de {brl(goal)})</span>}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"><div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} /></div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? <p className="py-16 text-center text-sm text-muted-foreground">Sua sacola está vazia.</p> : (
            <ul className="space-y-4">
              {cart.map((it) => {
                const p = PRODUCTS.find((x) => x.id === it.id);
                if (!p) return null;
                return (
                  <li key={it.id + it.size} className="grid grid-cols-[64px_minmax(0,1fr)_auto] gap-3">
                    <img src={p.image_url} alt={p.name} className="aspect-[3/4] w-16 rounded-md object-cover" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">Tamanho: {it.size}</p>
                      <div className="mt-2 inline-flex items-center rounded-md border border-border">
                        <button aria-label="Diminuir" onClick={() => setQty(it.id, it.size, it.qty - 1)} className="p-1.5"><Minus className="size-3" /></button>
                        <span className="w-6 text-center text-xs">{it.qty}</span>
                        <button aria-label="Aumentar" onClick={() => setQty(it.id, it.size, it.qty + 1)} className="p-1.5"><Plus className="size-3" /></button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <span className="text-sm font-semibold">{brl(unitPrice(p) * it.qty)}</span>
                      <button aria-label="Remover" onClick={() => setQty(it.id, it.size, 0)} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {cart.length > 0 && (
          <div className="space-y-3 border-t border-border p-5">
            <div className="flex gap-2">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Cupom de desconto" className="min-w-0 flex-1 rounded-md border border-input px-3 py-2 text-sm uppercase outline-hidden focus:border-foreground" />
              <button onClick={apply} className="rounded-md border border-foreground px-4 text-sm font-medium">Aplicar</button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" className="min-w-0 rounded-md border border-input px-3 py-2 text-sm outline-hidden focus:border-foreground" />
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Cidade / CEP" className="min-w-0 rounded-md border border-input px-3 py-2 text-sm outline-hidden focus:border-foreground" />
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>{brl(t.subtotal)}</span></div>
              {pct > 0 && <div className="flex justify-between text-primary"><span>Cupom {applied} (-{pct}%)</span><span>-{brl(t.discount)}</span></div>}
              <div className="flex justify-between text-base font-semibold"><span>Total estimado</span><span>{brl(t.total)}</span></div>
            </div>
            <button onClick={checkout} className="w-full rounded-md bg-whatsapp py-3.5 text-sm font-semibold text-whatsapp-foreground transition hover:opacity-90">Finalizar pedido no WhatsApp</button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
