import hero1 from "@/assets/hero1.jpg";
import hero2 from "@/assets/hero2.jpg";

export type StoreNiche = "moda" | "calcados" | "acessorios";

export interface PhysicalStoreConfig {
  active: boolean;
  title: string;
  address: string;
  cityState: string;
  hours?: string | undefined;
  mapsQuery?: string | undefined;
  mapsUrl?: string | undefined;
  hasPhysicalStore?: boolean | undefined;
}

export const DEFAULT_PHYSICAL_STORE: PhysicalStoreConfig = {
  active: false,
  title: "",
  address: "",
  cityState: "",
  hours: "",
  mapsQuery: "",
  mapsUrl: "",
};

export interface StoreThemeConfig {
  primary: string;
  primaryHover: string;
  secondary: string;
  background: string;
  surface: string;
  foreground: string;
  mutedForeground: string;
}

export interface StoreHeroConfig {
  images?: string[] | undefined;
  badge: string;
  title: string;
  subtitle: string;
}

export interface StoreConfig {
  slug: string;
  siteUrl?: string | undefined;
  name: string;
  niche: StoreNiche;
  enableAiDemoPricing?: boolean | undefined;
  enable_rental?: boolean | undefined;
  whatsapp: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  physicalStore?: PhysicalStoreConfig | undefined;
  theme: StoreThemeConfig;
  hero: StoreHeroConfig;
  defaultAnnouncement?: string | undefined;
  coupons?: Record<string, number> | undefined;
  giftThreshold?: number | undefined;
  giftLabel?: string | undefined;
}

export const STORE_CONFIG = {
  slug: (import.meta.env.VITE_STORE_SLUG ?? "").trim() || "ryan-boutique",
  siteUrl: "https://ryanboutique.com.br",
  name: "Ryan Boutique",
  niche: "moda" as StoreNiche,
  enableAiDemoPricing: false,
  enable_rental: true,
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
    subtitle:
      "Moda feminina, semijoias e calçados com curadoria exclusiva — peças para vestir a sua história todos os dias.",
  },
  defaultAnnouncement: "Novidades toda semana • Use o cupom PRIMEIRACOMPRA e ganhe 10% OFF",
  // Regras comerciais da sacola
  coupons: { PRIMEIRACOMPRA: 10 } as Record<string, number>,
  giftThreshold: 250,
  giftLabel: "Brinde especial",
};

const safeConfig = (): Partial<StoreConfig> => STORE_CONFIG as Partial<StoreConfig>;

export const ACTIVE_STORE_SLUG =
  String(safeConfig().slug ?? "").trim().toLowerCase() || "ryan-boutique";

export function getHeroImages(): string[] {
  const imgs = safeConfig().hero?.images;
  return Array.isArray(imgs)
    ? imgs.filter((item): item is string => typeof item === "string" && item.trim() !== "")
    : [];
}

export function getStoreCoupons(): Record<string, number> {
  const raw = safeConfig().coupons;
  return raw && typeof raw === "object" ? raw : { PRIMEIRACOMPRA: 10 };
}

export function getGiftThreshold(): number {
  const val = Number(safeConfig().giftThreshold);
  return Number.isFinite(val) && val > 0 ? val : 250;
}

export function getGiftLabel(): string {
  const label = String(safeConfig().giftLabel ?? "").trim();
  return label || "Brinde especial";
}

export function getDefaultAnnouncement(): string {
  return String(safeConfig().defaultAnnouncement ?? "").trim();
}

export function getStoreEnableRental(): boolean {
  return Boolean(safeConfig().enable_rental ?? false);
}

export function getPhysicalStore(
  config: Partial<StoreConfig> = safeConfig(),
): PhysicalStoreConfig {
  const raw = config?.physicalStore;
  const safeRaw: Partial<PhysicalStoreConfig> = raw && typeof raw === "object" ? raw : {};
  return {
    ...DEFAULT_PHYSICAL_STORE,
    ...safeRaw,
    active: Boolean(safeRaw.active),
    title: String(safeRaw.title ?? ""),
    address: String(safeRaw.address ?? ""),
    cityState: String(safeRaw.cityState ?? ""),
    hours: String(safeRaw.hours ?? ""),
    mapsQuery: String(safeRaw.mapsQuery ?? ""),
    mapsUrl: String(safeRaw.mapsUrl ?? ""),
  };
}

export const QUICK_SIZES = [
  "PP",
  "P",
  "M",
  "G",
  "GG",
  "G1",
  "Tamanho Único",
  "36",
  "38",
  "40",
  "42",
  "44",
] as const;

export const SHOE_SIZES = [
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
] as const;

export interface NicheCatalogDefaults {
  categories: readonly string[];
  materials: readonly string[];
}

export const NICHE_CATALOG_DEFAULTS: Record<StoreNiche, NicheCatalogDefaults> = {
  acessorios: {
    categories: ["Anéis", "Colares", "Brincos", "Pulseiras", "Tornozeleiras", "Conjuntos"],
    materials: ["Prata 925", "Semijoia", "Folheado", "Aço Inox", "Bijuteria Fina"],
  },
  moda: {
    categories: [
      "Vestidos",
      "Conjuntos",
      "Blusas & Croppeds",
      "Calças",
      "Shorts & Saias",
      "Macaquinhos & Macacões",
      "Tricot & Inverno",
      "Moda Praia",
    ],
    materials: [
      "Alfaiataria",
      "Linho",
      "Viscolinho",
      "Algodão",
      "Crepe",
      "Canelado",
      "Tricot",
      "Jeans",
      "Poliamida",
    ],
  },
  calcados: {
    categories: [
      "Sandálias",
      "Rasteiras",
      "Tênis",
      "Botas",
      "Scarpins",
      "Sapatilhas",
      "Mules & Tamancos",
      "Chinelos & Slides",
    ],
    materials: [
      "Couro",
      "Couro Sintético",
      "Camurça",
      "Nobuck",
      "Verniz",
      "Napa",
      "Têxtil / Malha",
      "Borracha / EVA",
    ],
  },
};

export const NICHE_DEFAULT_CATEGORIES: Record<StoreNiche, readonly string[]> = {
  acessorios: NICHE_CATALOG_DEFAULTS.acessorios.categories,
  moda: NICHE_CATALOG_DEFAULTS.moda.categories,
  calcados: NICHE_CATALOG_DEFAULTS.calcados.categories,
};

export const NICHE_DEFAULT_MATERIALS: Record<StoreNiche, readonly string[]> = {
  acessorios: NICHE_CATALOG_DEFAULTS.acessorios.materials,
  moda: NICHE_CATALOG_DEFAULTS.moda.materials,
  calcados: NICHE_CATALOG_DEFAULTS.calcados.materials,
};

export function isFashionNiche(niche: StoreNiche = STORE_CONFIG.niche): boolean {
  return niche === "moda";
}

export function isFootwearNiche(niche: StoreNiche = STORE_CONFIG.niche): boolean {
  return niche === "calcados";
}

export function supportsSizes(niche: StoreNiche = STORE_CONFIG.niche): boolean {
  return niche === "moda" || niche === "calcados";
}

export function getQuickSizesForNiche(niche: StoreNiche = STORE_CONFIG.niche): readonly string[] {
  return niche === "calcados" ? SHOE_SIZES : QUICK_SIZES;
}

export function getNicheDisplayName(niche: StoreNiche = STORE_CONFIG.niche): string {
  if (niche === "moda") return "Moda Feminina";
  if (niche === "calcados") return "Calçados";
  return "Acessórios";
}

export function getMaterialLabel(niche: StoreNiche = STORE_CONFIG.niche): "Tecido" | "Material" {
  return niche === "moda" ? "Tecido" : "Material";
}

export function getMaterialLabelPlural(
  niche: StoreNiche = STORE_CONFIG.niche,
): "Tecidos" | "Materiais" {
  return niche === "moda" ? "Tecidos" : "Materiais";
}

export function getDefaultBannerAlt(storeName: string = STORE_CONFIG.name): string {
  return `Banner ${storeName}`;
}

export function toggleQuickSize(currentSizes: string[] | null | undefined, size: string): string[] {
  const safeCurrent = Array.isArray(currentSizes) ? currentSizes : [];
  const exists = safeCurrent.includes(size);
  const next = exists ? safeCurrent.filter((item) => item !== size) : [...safeCurrent, size];
  const canonical = [
    ...QUICK_SIZES,
    ...SHOE_SIZES.filter((s) => !(QUICK_SIZES as readonly string[]).includes(s)),
  ];
  const orderIndex = new Map<string, number>(canonical.map((label, index) => [label, index]));
  return [...next].sort((a, b) => {
    const idxA = orderIndex.get(a);
    const idxB = orderIndex.get(b);
    if (idxA !== undefined && idxB !== undefined) return idxA - idxB;
    if (idxA !== undefined) return -1;
    if (idxB !== undefined) return 1;
    return a.localeCompare(b, "pt-BR");
  });
}

export function getWhatsappUrl(message?: string): string {
  const digits = String(safeConfig().whatsapp ?? "").replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function hasActivePhysicalStore(
  config: Partial<StoreConfig> = safeConfig(),
): boolean {
  return Boolean(config?.physicalStore?.active);
}

export function getPhysicalStoreMapsUrl(
  store?: Partial<PhysicalStoreConfig> | null,
): string {
  const ps =
    store && typeof store === "object"
      ? { ...DEFAULT_PHYSICAL_STORE, ...store }
      : getPhysicalStore();
  const directUrl = String(ps?.mapsUrl ?? "").trim();
  if (/^https?:\/\//i.test(directUrl)) return directUrl;
  const query =
    String(ps?.mapsQuery ?? "").trim() ||
    [ps?.address, ps?.cityState]
      .filter((item): item is string => typeof item === "string" && item.trim() !== "")
      .join(", ");
  if (/^https?:\/\//i.test(query)) return query;
  return query
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
    : "https://www.google.com/maps";
}
