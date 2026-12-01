import hero1 from "@/assets/hero1.jpg";
import hero2 from "@/assets/hero2.jpg";

export type StoreNiche = "moda" | "calcados" | "acessorios";

export const STORE_CONFIG = {
  slug: "ryan-boutique",
  siteUrl: "https://ryanboutique.com.br",
  name: "Ryan Boutique",
  niche: "moda" as StoreNiche,
  enableAiDemoPricing: false,
  whatsapp: "5531997515006",
  whatsappDisplay: "(31) 99751-5006",
  instagramHandle: "@ryanboutique10",
  instagramUrl: "https://instagram.com/ryanboutique10",
  physicalStore: {
    active: true,
    title: "Loja Física Ryan Boutique",
    address: "Rua da Bahia, 1000 — Centro",
    cityState: "Belo Horizonte • MG",
    hours: "Seg a Sex 9h–18h • Sáb 9h–13h",
    mapsQuery: "Rua da Bahia 1000 Belo Horizonte MG",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+da+Bahia+1000+Belo+Horizonte+MG",
  },
  theme: {
    primary: "#9A5B36",
    primaryHover: "#7F4A2B",
    secondary: "#F5F5F4",
    background: "#FFFFFF",
    surface: "#F5F5F4",
    foreground: "#1C1917",
    mutedForeground: "#78716C",
  },
  hero: {
    /** Banners verticais (4:5) do Hero; vazio = usa fotos das peças featured. */
    images: [hero1, hero2] as string[],
    badge: "✨ Nova Coleção",
    title: "Estilo atemporal pensado para acompanhar o seu ritmo",
    subtitle: "Moda feminina, semijoias e calçados com curadoria exclusiva — peças para vestir a sua história todos os dias.",
  },
  defaultAnnouncement: "Novidades toda semana • Use o cupom PRIMEIRACOMPRA e ganhe 10% OFF",
  // Regras comerciais da sacola
  coupons: { PRIMEIRACOMPRA: 10 } as Record<string, number>,
  giftThreshold: 250,
  giftLabel: "Brinde especial",
};

export function getWhatsappUrl(message?: string): string {
  const base = `https://wa.me/${STORE_CONFIG.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function hasActivePhysicalStore(): boolean {
  return STORE_CONFIG.physicalStore.active;
}

export function getPhysicalStoreMapsUrl(): string {
  const ps = STORE_CONFIG.physicalStore;
  return ps.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ps.mapsQuery)}`;
}
