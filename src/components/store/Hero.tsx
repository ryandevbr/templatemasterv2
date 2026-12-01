import { MapPin, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { STORE_CONFIG, getWhatsappUrl, getPhysicalStoreMapsUrl, hasActivePhysicalStore } from "@/config/store.config";
import { PRODUCTS } from "@/data/catalog";

// Banners verticais dedicados primeiro; sem eles, fotos (3:4) das peças em destaque.
const SLIDES = STORE_CONFIG.hero.images.length > 0
  ? STORE_CONFIG.hero.images
  : PRODUCTS.filter((p) => p.active && p.featured).map((p) => p.image_url).slice(0, 5);

export function Hero() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => { if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true); }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, [playing]);
  const { hero, physicalStore: ps } = STORE_CONFIG;
  return (
    <section id="inicio" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 md:grid-cols-[1.1fr_1fr] md:py-16">
      <div>
        <span className="inline-block rounded-full border border-border px-3 py-1 text-xs tracking-wide">{hero.badge}</span>
        <h1 className="mt-6 font-display text-5xl font-medium leading-[1.02] tracking-tight text-balance md:text-7xl">{hero.title}</h1>
        <p className="mt-6 max-w-md text-base text-muted-foreground">{hero.subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#colecao" className="rounded-md bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition hover:bg-primary-hover">Explorar coleção</a>
          <a href={getWhatsappUrl()} target="_blank" rel="noreferrer" className="rounded-md border border-foreground px-6 py-3.5 text-sm font-semibold uppercase tracking-widest transition hover:bg-surface">Atendimento WhatsApp</a>
        </div>
        {hasActivePhysicalStore() && <a href={getPhysicalStoreMapsUrl()} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:underline"><MapPin className="size-4" /> {ps.address} • {ps.cityState}</a>}
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
        {SLIDES.map((s, k) => (
          <img key={s} src={s} alt="Campanha Ryan Boutique" fetchPriority={k === 0 ? "high" : "auto"} className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute right-4 top-4 flex items-center gap-2">
          {SLIDES.map((s, k) => <button key={s} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full bg-background transition-all ${k === i ? "w-6" : "w-1.5 opacity-60"}`} />)}
          <button aria-label={playing ? "Pausar" : "Reproduzir"} onClick={() => setPlaying((p) => !p)} className="grid size-7 place-items-center rounded-full bg-background/80 text-foreground">{playing ? <Pause className="size-3" /> : <Play className="size-3" />}</button>
        </div>
        <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-background/90 px-4 py-3 text-center text-xs font-medium tracking-wide backdrop-blur-sm">Curadoria Exclusiva • Envio para todo o Brasil</div>
      </div>
    </section>
  );
}
