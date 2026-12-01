import { Heart, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { STORE_CONFIG } from "@/config/store.config";
import { readableOn } from "@/lib/cart-math";
import { useStore } from "@/lib/store-context";

const NAV = [["Início", "inicio"], ["Coleção", "colecao"], ["Destaques", "colecao"], ["Sobre", "sobre"]] as const;

export function Header({ onSearch, onFavorites }: { onSearch: (q: string) => void; onFavorites: () => void }) {
  const { cart, favorites, setCartOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const tone = readableOn(STORE_CONFIG.theme.primary);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const [before, after] = STORE_CONFIG.defaultAnnouncement.split("PRIMEIRACOMPRA");
  return (
    <>
      <div className="border-b border-border bg-background px-4 py-2 text-center text-xs tracking-wide text-foreground">
        {before}
        {after !== undefined && <span className="mx-1 rounded-sm border border-dashed border-primary px-1.5 py-0.5 font-semibold text-primary">PRIMEIRACOMPRA</span>}
        {after}
      </div>
      <header className={`sticky top-0 z-40 bg-primary ${tone === "light" ? "text-primary-foreground" : "text-foreground"}`}>
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 md:grid-cols-[1fr_auto_1fr]">
          <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-current/40 font-display text-lg font-semibold">R</span>
            <span className="truncate font-display text-xl tracking-wide">{STORE_CONFIG.name}</span>
          </a>
          <nav className="hidden gap-8 text-xs font-medium uppercase tracking-[0.25em] md:flex">
            {NAV.map(([l, id]) => <a key={id} href={`#${id}`} className="opacity-90 transition hover:opacity-100">{l}</a>)}
          </nav>
          <div className="flex items-center justify-end gap-1">
            <button aria-label="Buscar" onClick={() => setOpen((v) => !v)} className="rounded-full p-2 transition hover:bg-current/10"><Search className="size-5" /></button>
            <button aria-label="Favoritos" onClick={onFavorites} className="relative rounded-full p-2 transition hover:bg-current/10">
              <Heart className="size-5" />
              {favorites.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-background text-[10px] font-bold text-primary">{favorites.length}</span>}
            </button>
            <button onClick={() => setCartOpen(true)} className="ml-1 flex items-center gap-2 rounded-full border border-current/40 px-3 py-1.5 text-sm font-medium transition hover:bg-current/10">
              <ShoppingBag className="size-4" /> <span className="hidden sm:inline">Sacola</span>
              <span className="grid size-5 place-items-center rounded-full bg-background text-[11px] font-bold text-primary">{count}</span>
            </button>
          </div>
        </div>
        {open && (
          <form className="mx-auto flex max-w-7xl gap-2 px-4 pb-3" onSubmit={(e) => { e.preventDefault(); onSearch(q); setOpen(false); }}>
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nome ou SKU…" className="min-w-0 flex-1 rounded-full bg-background px-4 py-2 text-sm text-foreground outline-hidden" />
            <button type="submit" className="rounded-full bg-background px-4 text-sm font-medium text-primary">Buscar</button>
            <button type="button" aria-label="Fechar busca" onClick={() => setOpen(false)} className="p-2"><X className="size-4" /></button>
          </form>
        )}
      </header>
    </>
  );
}
