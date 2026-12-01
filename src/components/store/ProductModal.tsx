import { MessageCircle, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getWhatsappUrl } from "@/config/store.config";
import type { Product } from "@/data/catalog";
import { useStore } from "@/lib/store-context";
import { PriceTag, SizeChips } from "./ProductCard";

export function ProductModal({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const { add, setCartOpen } = useStore();
  const [size, setSize] = useState<string | null>(null);
  useEffect(() => setSize(p && p.sizes.length === 1 ? p.sizes[0]! : null), [p]);
  if (!p) return null;
  const wa = getWhatsappUrl(`Olá! Tenho uma dúvida sobre a peça "${p.name}" (SKU ${p.sku}).`);
  const share = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/?produto=${p.id}`);
    toast.success("Link da peça copiado!");
  };
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto p-0 sm:rounded-xl">
        <div className="grid md:grid-cols-2">
          <img src={p.image_url} alt={p.name} className="aspect-[3/4] w-full object-cover md:rounded-l-xl" />
          <div className="flex flex-col gap-4 p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{p.category}{p.material ? ` • ${p.material}` : ""}</p>
            <DialogTitle className="font-display text-3xl font-medium leading-tight">{p.name}</DialogTitle>
            <PriceTag p={p} large />
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">{p.description}</DialogDescription>
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest">Detalhes & Características</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">{p.characteristics.map((c) => <li key={c}>— {c}</li>)}</ul>
            </div>
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest">Tamanho / Numeração</h4>
              <SizeChips sizes={p.sizes} value={size} onChange={setSize} />
            </div>
            <div className="mt-2 flex flex-col gap-2">
              {p.in_stock ? (
                <button onClick={() => { if (!size) { toast.error("Escolha um tamanho"); return; } add(p.id, size); onClose(); setCartOpen(true); }}
                  className="rounded-md bg-primary py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition hover:bg-primary-hover">Adicionar à sacola</button>
              ) : <span className="rounded-md border border-border py-3 text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">Esgotado</span>}
              <a href={wa} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-md border border-foreground py-3 text-sm font-medium transition hover:bg-surface"><MessageCircle className="size-4" /> Tirar dúvida no WhatsApp</a>
              <button onClick={share} className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:text-foreground"><Share2 className="size-4" /> Compartilhar peça</button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
