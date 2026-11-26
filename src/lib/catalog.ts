import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type CatalogCategory = "web" | "ia" | "consultoria";

export interface CatalogItem {
  id: string;
  icon: string;
  name: string;
  category: CatalogCategory;
  description: string;
  deliverables: string[];
  regularPrice: number;
  promoPrice: number;
  fromPrice: boolean;
  promoActive: boolean;
}

export const WHATSAPP_NUMBER = "5564992049525";

export const CATEGORY_LABELS: Record<CatalogCategory, string> = {
  web: "Web & Apps",
  ia: "IA & Automação",
  consultoria: "Consultoria & Educação",
};

export const DEFAULT_CATALOG: CatalogItem[] = [
  { id: "landing", icon: "Rocket", name: "Landing Page de Alta Conversão", category: "web", description: "Página focada em transformar visitantes em contatos e vendas.", deliverables: ["Copy estratégica", "100% responsiva", "SEO base", "Integração com WhatsApp e Pixel"], regularPrice: 2490, promoPrice: 1490, fromPrice: false, promoActive: true },
  { id: "site", icon: "Globe", name: "Site Institucional / Corporativo", category: "web", description: "Presença digital completa e profissional para sua empresa.", deliverables: ["Múltiplas seções", "Performance otimizada", "Captura de leads", "Identidade alinhada à marca"], regularPrice: 4200, promoPrice: 2790, fromPrice: false, promoActive: true },
  { id: "sistemas", icon: "Cpu", name: "Sistemas Personalizados & Web Apps / SaaS", category: "web", description: "Software sob medida para as regras do seu negócio.", deliverables: ["Arquitetura sob medida", "Painéis administrativos", "Regras de negócio", "Integrações"], regularPrice: 8900, promoPrice: 6490, fromPrice: true, promoActive: true },
  { id: "mobile", icon: "Smartphone", name: "Aplicativos Mobile (iOS / Android / PWA)", category: "web", description: "Apps rápidos e intuitivos para seus clientes e equipe.", deliverables: ["Experiência mobile fluida", "Notificações", "Fluxos operacionais"], regularPrice: 10500, promoPrice: 7890, fromPrice: true, promoActive: true },
  { id: "agentes", icon: "BrainCircuit", name: "Agentes de IA Autônomos", category: "ia", description: "IA que atende, qualifica e opera tarefas 24 horas por dia.", deliverables: ["Atendimento e triagem", "Qualificação de leads", "Base de conhecimento", "Regras personalizadas"], regularPrice: 3800, promoPrice: 2390, fromPrice: false, promoActive: true },
  { id: "automacao", icon: "GitBranch", name: "Automação com Agentes e Chatbots (WhatsApp / Fluxos)", category: "ia", description: "Elimine tarefas repetitivas conectando seus canais e ferramentas.", deliverables: ["Integração de canais", "Automação de tarefas", "Webhooks", "CRM e planilhas"], regularPrice: 2990, promoPrice: 1790, fromPrice: false, promoActive: true },
  { id: "consultoria", icon: "Compass", name: "Consultoria e Implementação de IA nas Empresas", category: "consultoria", description: "Do diagnóstico à implantação de IA com resultados práticos.", deliverables: ["Diagnóstico de gargalos", "Roadmap prático de IA", "Implantação assistida", "Governança"], regularPrice: 5500, promoPrice: 3690, fromPrice: false, promoActive: true },
  { id: "treinamentos", icon: "GraduationCap", name: "Treinamentos In-Company em IA & Produtividade", category: "consultoria", description: "Sua equipe dominando IA no dia a dia de trabalho.", deliverables: ["Formação prática", "Aplicação comercial", "Rotinas administrativas", "Rotinas operacionais"], regularPrice: 3200, promoPrice: 1990, fromPrice: false, promoActive: true },
  { id: "palestras", icon: "Mic", name: "Palestras sobre IA & Transformação Digital", category: "consultoria", description: "Apresentação executiva e inspiradora para eventos e empresas.", deliverables: ["Conteúdo executivo", "Demonstrações reais", "Formato para eventos"], regularPrice: 4500, promoPrice: 2990, fromPrice: false, promoActive: true },
];

export const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const discountPercent = (item: CatalogItem) =>
  item.regularPrice > 0 && item.promoActive && item.promoPrice < item.regularPrice
    ? Math.round((1 - item.promoPrice / item.regularPrice) * 100)
    : 0;

export const currentPrice = (item: CatalogItem) => (item.promoActive ? item.promoPrice : item.regularPrice);

export const whatsappLink = (item: CatalogItem) => {
  const price = `${item.fromPrice ? "a partir de " : ""}${formatBRL(currentPrice(item))}`;
  const promo = item.promoActive ? " na condição de Black Friday" : "";
  const msg = `Olá, LM Code! Tenho interesse em "${item.name}"${promo} (${price}). Pode me enviar uma proposta?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
};

type CatalogRow = Database["public"]["Tables"]["catalog_items"]["Row"];

const fromRow = (row: CatalogRow): CatalogItem => ({
  id: row.id,
  icon: row.icon,
  name: row.name,
  category: row.category as CatalogCategory,
  description: row.description,
  deliverables: row.deliverables,
  regularPrice: row.regular_price,
  promoPrice: row.promo_price,
  fromPrice: row.from_price,
  promoActive: row.promo_active,
});

export const fetchCatalog = async (): Promise<CatalogItem[]> => {
  const { data, error } = await supabase
    .from("catalog_items")
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(fromRow);
};

export const saveCatalog = async (items: CatalogItem[]) => {
  const { data: existing, error: readError } = await supabase.from("catalog_items").select("id");
  if (readError) throw readError;

  const ids = new Set(items.map((item) => item.id));
  const removedIds = (existing ?? []).map((item) => item.id).filter((id) => !ids.has(id));
  if (removedIds.length > 0) {
    const { error } = await supabase.from("catalog_items").delete().in("id", removedIds);
    if (error) throw error;
  }

  if (items.length > 0) {
    const { error } = await supabase.from("catalog_items").upsert(items.map((item, index) => ({
      id: item.id,
      icon: item.icon,
      name: item.name,
      category: item.category,
      description: item.description,
      deliverables: item.deliverables,
      regular_price: item.regularPrice,
      promo_price: item.promoPrice,
      from_price: item.fromPrice,
      promo_active: item.promoActive,
      display_order: index + 1,
    })));
    if (error) throw error;
  }
};
