import { Heart, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { STORE_CONFIG, getDefaultAnnouncement } from "@/config/store.config";
import { useStore } from "@/lib/store-context";
import type { StoreAnnouncement } from "@/types";

const NAV = [
  ["Início", "inicio"],
  ["Coleção", "colecao"],
  ["Destaques", "colecao"],
  ["Sobre", "sobre"],
] as const;

interface HeaderProps {
  onSearch: (q: string) => void;
  onFavorites: () => void;
  announcement?: StoreAnnouncement | undefined;
}

export function Header({ onSearch, onFavorites, announcement }: HeaderProps) {
  const { cart, favorites, setCartOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [logoError, setLogoError] = useState(false);
  const safeCart = Array.isArray(cart) ? cart : [];
  const safeFavorites = Array.isArray(favorites) ? favorites : [];
  const count = safeCart.reduce((s, i) => s + (i?.qty ?? 0), 0);

  const showAnnouncement = announcement ? announcement.active : Boolean(getDefaultAnnouncement());
  const announcementText = announcement ? (announcement.text ?? "") : getDefaultAnnouncement();
  const [before, after] = announcementText.split("PRIMEIRACOMPRA");

  return (
    <>
      {showAnnouncement && announcementText.trim() !== "" && (
        <div className="bg-primary px-4 py-2 text-center text-xs tracking-wide text-primary-foreground">
          {before}
          {after !== undefined && (
            <span className="mx-1 rounded-sm border border-dashed border-current/60 bg-current/10 px-1.5 py-0.5 font-semibold">
              PRIMEIRACOMPRA
            </span>
          )}
          {after}
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#inicio"
            aria-label={STORE_CONFIG.name}
            className="inline-flex min-w-0 items-center justify-self-start"
          >
            {!logoError ? (
              <img
                src="/logo.png"
                alt={STORE_CONFIG.name}
                onError={() => setLogoError(true)}
                className="h-10 sm:h-12 md:h-14 w-auto max-w-[200px] sm:max-w-[240px] object-contain"
              />
            ) : (
              <span className="truncate font-display text-xl tracking-wide text-foreground">
                {STORE_CONFIG.name}
              </span>
            )}
          </a>
          <nav className="hidden gap-8 text-xs font-medium uppercase tracking-[0.25em] md:flex">
            {NAV.map(([l, id]) => (
              <a
                key={l}
                href={`#${id}`}
                className="text-foreground/85 transition hover:text-primary"
              >
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-1">
            <button
              aria-label="Buscar"
              onClick={() => setOpen((v) => !v)}
              className="rounded-full p-2 text-foreground transition hover:bg-surface hover:text-primary"
            >
              <Search className="size-5" />
            </button>
            <button
              aria-label="Favoritos"
              onClick={onFavorites}
              className="relative rounded-full p-2 text-foreground transition hover:bg-surface hover:text-primary"
            >
              <Heart className="size-5" />
              {safeFavorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {safeFavorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="ml-1 flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm font-medium text-foreground transition hover:border-primary hover:bg-surface hover:text-primary"
            >
              <ShoppingBag className="size-4" /> <span className="hidden sm:inline">Sacola</span>
              <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                {count}
              </span>
            </button>
          </div>
        </div>
        {open && (
          <form
            className="mx-auto flex max-w-7xl gap-2 px-4 pb-3"
            onSubmit={(e) => {
              e.preventDefault();
              onSearch(q);
              setOpen(false);
            }}
          >
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por nome ou SKU…"
              className="min-w-0 flex-1 rounded-full border border-input bg-surface px-4 py-2 text-sm text-foreground outline-hidden focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary-hover"
            >
              Buscar
            </button>
            <button
              type="button"
              aria-label="Fechar busca"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-muted-foreground transition hover:bg-surface hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </form>
        )}
      </header>
    </>
  );
}
