import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Clock, CreditCard, Instagram, MapPin, MessageCircle, Sparkles, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { CartDrawer } from "@/components/store/CartDrawer";
import { Header } from "@/components/store/Header";
import { Hero } from "@/components/store/Hero";
import { ProductCard } from "@/components/store/ProductCard";
import { ProductModal } from "@/components/store/ProductModal";
import { STORE_CONFIG, getPhysicalStoreMapsUrl, getWhatsappUrl, hasActivePhysicalStore } from "@/config/store.config";
import { PRODUCTS, type Product } from "@/data/catalog";
import { unitPrice } from "@/lib/cart-math";
import { StoreProvider, useStore } from "@/lib/store-context";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { produto?: string } => (typeof s["produto"] === "string" ? { produto: s["produto"] } : {}),
  head: () => ({
    meta: [
      { title: "Ryan Boutique — Moda feminina, semijoias e calçados" },
      { name: "description", content: "Boutique online com curadoria exclusiva: vestidos, conjuntos, prata 925, semijoias e calçados. Envio para todo o Brasil." },
      { property: "og:title", content: "Ryan Boutique — Lookbook" },
      { property: "og:description", content: "Moda feminina, semijoias e calçados com curadoria exclusiva." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
  }),
  component: () => <StoreProvider><Page /></StoreProvider>,
});

const PERKS = [
  [Truck, "Envio Rápido", "Para todo o Brasil"],
  [Sparkles, "Curadoria Exclusiva", "Peças selecionadas com rigor"],
  [CreditCard, "Facilidade", "Pix, cartão e atendimento direto"],
  [MessageCircle, "Consultoria", "Ajuda personalizada no WhatsApp"],
] as const;

type Filter = { label: string; test: (p: Product) => boolean };

function Page() {
  const { produto } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const { favorites } = useStore();
  const [filter, setFilter] = useState("Todos");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("destaques");
  const active = PRODUCTS.filter((p) => p.active);

  const filters = useMemo<Filter[]>(() => {
    const uniq = (xs: (string | null)[]) => [...new Set(xs.filter((x): x is string => !!x))];
    return [
      { label: "Todos", test: () => true },
      { label: "Favoritos", test: (p) => favorites.includes(p.id) },
      { label: "Promoções", test: (p) => p.is_on_sale },
      { label: "Destaques", test: (p) => p.featured },
      ...uniq(active.map((p) => p.category)).map((c) => ({ label: c, test: (p: Product) => p.category === c })),
      ...uniq(active.map((p) => p.material)).map((m) => ({ label: m, test: (p: Product) => p.material === m })),
    ];
  }, [favorites, active]);

  const list = useMemo(() => {
    const f = filters.find((x) => x.label === filter) ?? filters[0]!;
    const term = q.trim().toLowerCase();
    const r = active.filter((p) => f.test(p) && (!term || p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term)));
    if (sort === "menor") r.sort((a, b) => unitPrice(a) - unitPrice(b));
    else if (sort === "maior") r.sort((a, b) => unitPrice(b) - unitPrice(a));
    else r.sort((a, b) => Number(b.featured) - Number(a.featured));
    return r;
  }, [filters, filter, q, sort, active]);

  const open = PRODUCTS.find((p) => p.id === produto) ?? null;
  const openP = (id: string) => navigate({ search: { produto: id } });
  const ps = STORE_CONFIG.physicalStore;
  const scrollTo = () => document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onSearch={(v) => { setQ(v); setFilter("Todos"); scrollTo(); }} onFavorites={() => { setFilter("Favoritos"); scrollTo(); }} />
      <main>
        <Hero />
        <section className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
            {PERKS.map(([Icon, t, d]) => (
              <div key={t} className="flex items-start gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
                <div className="min-w-0"><p className="text-sm font-semibold">{t}</p><p className="text-xs text-muted-foreground">{d}</p></div>
              </div>
            ))}
          </div>
        </section>


        <section id="colecao" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16">
          <h2 className="font-display text-4xl font-medium md:text-5xl">A Coleção</h2>
          <div className="-mx-4 mt-6 flex gap-3 overflow-x-auto px-4 pb-2">
            {filters.map((f) => {
              const thumb = active.find(f.test)?.image_url ?? active[0]?.image_url;
              const on = f.label === filter;
              return (
                <button key={f.label} onClick={() => setFilter(f.label)} className={`flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-4 text-sm transition ${on ? "border-foreground bg-foreground text-background" : "border-border bg-surface hover:border-foreground"}`}>
                  <img src={thumb} alt="" className="size-9 rounded-full object-cover" />
                  {f.label}
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">{list.length} {list.length === 1 ? "peça encontrada" : "peças encontradas"}</p>
            <div className="flex gap-2">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nome ou SKU" aria-label="Buscar peças" className="min-w-0 flex-1 rounded-md border border-input px-3 py-2 text-sm outline-hidden focus:border-foreground sm:w-64" />
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar" className="rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="destaques">Destaques</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option>
              </select>
            </div>
          </div>
          {list.length === 0 ? <p className="py-20 text-center text-muted-foreground">Nenhuma peça encontrada.</p> : (
            <div className="mt-8 grid grid-cols-2 gap-3 gap-y-8 sm:gap-5 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {list.map((p) => <ProductCard key={p.id} p={p} onOpen={() => openP(p.id)} />)}
            </div>
          )}
        </section>

        <section id="sobre" className="bg-surface">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Sobre a marca</p>
              <h2 className="mt-3 font-display text-5xl font-medium">{STORE_CONFIG.name}</h2>
              <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">Nascemos do desejo de oferecer peças que atravessam estações. Cada vestido, joia em prata 925, semijoia e calçado passa por uma curadoria cuidadosa de tecido, acabamento e caimento — para que você monte looks versáteis, elegantes e com a sua cara.</p>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">Atendimento próximo, consultoria pelo WhatsApp e envio para todo o Brasil.</p>
            </div>
            {hasActivePhysicalStore() && (
              <div className="rounded-xl border border-border bg-background p-6">
                <h3 className="font-display text-2xl">{ps.title}</h3>
                <p className="mt-4 flex gap-2 text-sm"><MapPin className="size-4 shrink-0 text-primary" />{ps.address}<br />{ps.cityState}</p>
                <p className="mt-3 flex gap-2 text-sm"><Clock className="size-4 shrink-0 text-primary" />{ps.hours}</p>
                <a href={getPhysicalStoreMapsUrl()} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-md bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground hover:bg-primary-hover">Abrir no Google Maps</a>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-3">
          <div><p className="font-display text-3xl">{STORE_CONFIG.name}</p><p className="mt-2 text-sm opacity-70">Moda feminina, semijoias & calçados.</p></div>
          <nav className="flex flex-col gap-2 text-sm opacity-80">
            <a href="#inicio">Início</a><a href="#colecao">Coleção</a><a href="#colecao">Destaques</a><a href="#sobre">Sobre</a>
          </nav>
          <div className="flex flex-col items-start gap-3">
            <a href={STORE_CONFIG.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-background/30 px-4 py-2 text-sm"><Instagram className="size-4" /> {STORE_CONFIG.instagramHandle}</a>
            <a href={getWhatsappUrl()} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm text-whatsapp-foreground"><MessageCircle className="size-4" /> {STORE_CONFIG.whatsappDisplay}</a>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl justify-between border-t border-background/15 px-4 py-5 text-xs opacity-60">
          <span>© {STORE_CONFIG.name}</span><Link to="/admin">Painel</Link>
        </div>
      </footer>
      <CartDrawer />
      <ProductModal p={open} onClose={() => navigate({ search: {} })} />
    </div>
  );
}
