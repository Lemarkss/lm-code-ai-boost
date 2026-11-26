import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { icons, MessageCircle, Eye, Pencil } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useCatalog } from "@/hooks/useCatalog";
import { trackWhatsAppConversion } from "@/lib/adsTracking";
import BlackFridayBadge from "@/components/BlackFridayBadge";
import CatalogEditor from "@/components/CatalogEditor";
import {
  CATEGORY_LABELS, CatalogCategory, currentPrice, discountPercent,
  formatBRL, hasVisiblePrice, isBlackFridayActive, whatsappLink,
} from "@/lib/catalog";

type Filter = "todos" | CatalogCategory;
const filters: { key: Filter; label: string }[] = [
  { key: "todos", label: "Todos" },
  ...(Object.keys(CATEGORY_LABELS) as CatalogCategory[]).map((k) => ({ key: k as Filter, label: CATEGORY_LABELS[k] })),
];

const ItemIcon = ({ name }: { name: string }) => {
  const Icon = icons[name as keyof typeof icons] ?? icons.Sparkles;
  return <Icon size={26} className="text-primary-foreground" />;
};

const CatalogSection = () => {
  const { isAdmin } = useAuth();
  const catalog = useCatalog();
  const { items } = catalog;
  const [filter, setFilter] = useState<Filter>("todos");
  const [mode, setMode] = useState<"cliente" | "edicao">("cliente");
  const campaignActive = isBlackFridayActive();

  useEffect(() => {
    const open = () => { if (window.location.hash === "#editar-valores" && isAdmin) setMode("edicao"); };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [isAdmin]);

  const handleSave = async () => {
    try {
      await catalog.save();
      toast.success("Valor do site publicado para todos os visitantes.");
    } catch (reason: unknown) {
      toast.error(reason instanceof Error ? reason.message : "Não foi possível salvar o valor do site.");
    }
  };

  const visible = useMemo(() => items.filter((i) => filter === "todos" || i.category === filter), [items, filter]);

  return (
    <section id="catalogo" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          {campaignActive && <div className="mb-5"><BlackFridayBadge /></div>}
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-4 text-foreground">
            Catálogo de <span className="text-gradient">Soluções</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            {campaignActive
              ? "Site para empresas e lojas com condição especial até 27 de novembro. Demais soluções sob orçamento."
              : "Software, IA e educação com propostas personalizadas para o seu negócio."}
          </p>
        </motion.div>

        {isAdmin && (
          <div id="editar-valores" className="flex justify-center mb-8">
            <div className="inline-flex glass-card rounded-lg p-1">
              <button onClick={() => setMode("cliente")} className={`flex items-center gap-2 px-4 py-2 rounded-md font-body text-sm transition-colors ${mode === "cliente" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                <Eye size={16} /> Visualização do Cliente
              </button>
              <button onClick={() => setMode("edicao")} className={`flex items-center gap-2 px-4 py-2 rounded-md font-body text-sm transition-colors ${mode === "edicao" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                <Pencil size={16} /> Editar valor do site
              </button>
            </div>
          </div>
        )}

        {mode === "edicao" && isAdmin ? (
          <CatalogEditor items={items} onChange={catalog.setItems} onSave={() => void handleSave()} saving={catalog.saving} dirty={catalog.dirty} />
        ) : (
          <>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {filters.map((f) => (
                <button key={f.key} onClick={() => setFilter(f.key)} className={`font-body text-sm px-4 py-2 rounded-full border transition-colors ${filter === f.key ? "bg-gradient-primary text-primary-foreground border-transparent" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`}>
                  {f.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((item) => {
                const showPrice = hasVisiblePrice(item);
                const showPromotion = showPrice && campaignActive && item.promoActive;
                const off = showPromotion ? discountPercent(item) : 0;
                return (
                  <motion.div key={item.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className={`glass-card rounded-xl p-7 flex flex-col relative transition-colors hover:border-primary/40 ${showPromotion ? "border-gold/30" : ""}`}>
                    {showPromotion && (
                      <span className="absolute top-5 right-5 font-mono text-[11px] font-bold uppercase tracking-wider text-gold-foreground bg-gold rounded px-2 py-1">
                        Black Friday{off ? ` −${off}%` : ""}
                      </span>
                    )}
                    <div className="w-14 h-14 rounded-lg bg-gradient-primary flex items-center justify-center mb-5 shadow-[var(--shadow-glow)]">
                      <ItemIcon name={item.icon} />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-primary mb-2">{CATEGORY_LABELS[item.category]}</span>
                    <h3 className="font-display text-base font-semibold text-foreground mb-2">{item.name}</h3>
                    <p className="font-body text-sm text-muted-foreground mb-4">{item.description}</p>
                    <ul className="space-y-1.5 mb-6">
                      {item.deliverables.map((d) => (
                        <li key={d} className="font-body text-sm text-foreground/90 flex gap-2"><span className="text-primary">▹</span>{d}</li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      {showPrice ? (
                        <>
                          {showPromotion && item.regularPrice > item.promoPrice && (
                            <p className="font-mono text-sm text-muted-foreground line-through">De {formatBRL(item.regularPrice)}</p>
                          )}
                          <p className="font-mono text-2xl font-bold text-foreground mb-4">
                            <span className={showPromotion ? "text-gold" : ""}>{formatBRL(currentPrice(item))}</span>
                          </p>
                        </>
                      ) : (
                        <p className="font-body text-sm text-muted-foreground mb-4">Orçamento personalizado</p>
                      )}
                      <a href={whatsappLink(item)} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppConversion}
                        className="w-full bg-gradient-primary text-primary-foreground font-body font-semibold text-sm px-5 py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                        <MessageCircle size={18} /> {showPrice ? "Contratar no WhatsApp" : "Solicitar orçamento"}
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CatalogSection;
