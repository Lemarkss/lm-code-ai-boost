import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { icons, MessageCircle, Plus, RotateCcw, Trash2, Eye, Pencil, Tag } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { trackWhatsAppConversion } from "@/lib/adsTracking";
import {
  CATEGORY_LABELS, CatalogCategory, CatalogItem, DEFAULT_CATALOG, currentPrice, discountPercent,
  formatBRL, loadCatalog, saveCatalog, whatsappLink,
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

const inputCls = "w-full bg-background/60 border border-border rounded-md px-3 py-2 font-body text-sm text-foreground focus:outline-none focus:border-primary";

const CatalogSection = () => {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState<CatalogItem[]>(loadCatalog);
  const [filter, setFilter] = useState<Filter>("todos");
  const [mode, setMode] = useState<"cliente" | "edicao">("cliente");

  useEffect(() => { saveCatalog(items); }, [items]);
  useEffect(() => {
    const open = () => { if (window.location.hash === "#editar-valores" && isAdmin) setMode("edicao"); };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [isAdmin]);

  const visible = useMemo(() => items.filter((i) => filter === "todos" || i.category === filter), [items, filter]);
  const update = (id: string, patch: Partial<CatalogItem>) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  const addItem = () => setItems((prev) => [...prev, {
    id: `novo-${Date.now()}`, icon: "Sparkles", name: "Novo serviço", category: "web", description: "Descreva o problema que este serviço resolve.",
    deliverables: ["Entregável 1"], regularPrice: 1000, promoPrice: 790, fromPrice: false, promoActive: true,
  }]);
  const restore = () => { if (confirm("Restaurar todos os valores padrão sugeridos?")) setItems(DEFAULT_CATALOG.map((i) => ({ ...i, deliverables: [...i.deliverables] }))); };

  return (
    <section id="catalogo" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-gold border border-gold/40 bg-gold/10 rounded-full px-4 py-1.5">
            <Tag size={14} /> Black Friday LM Code
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-4 text-foreground">
            Catálogo de <span className="text-gradient">Soluções</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Software, IA e educação com condições especiais por tempo limitado.
          </p>
        </motion.div>

        {isAdmin && (
          <div id="editar-valores" className="flex justify-center mb-8">
            <div className="inline-flex glass-card rounded-lg p-1">
              <button onClick={() => setMode("cliente")} className={`flex items-center gap-2 px-4 py-2 rounded-md font-body text-sm transition-colors ${mode === "cliente" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                <Eye size={16} /> Visualização do Cliente
              </button>
              <button onClick={() => setMode("edicao")} className={`flex items-center gap-2 px-4 py-2 rounded-md font-body text-sm transition-colors ${mode === "edicao" ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                <Pencil size={16} /> Editar Valores & Ofertas
              </button>
            </div>
          </div>
        )}

        {mode === "edicao" && isAdmin ? (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 justify-end">
              <button onClick={addItem} className="flex items-center gap-2 bg-gradient-primary text-primary-foreground font-body text-sm font-semibold px-4 py-2 rounded-lg"><Plus size={16} /> Adicionar serviço</button>
              <button onClick={restore} className="flex items-center gap-2 border border-border text-foreground font-body text-sm px-4 py-2 rounded-lg hover:border-primary/50"><RotateCcw size={16} /> Restaurar valores padrão</button>
            </div>
            <p className="font-body text-xs text-muted-foreground text-right">As alterações são salvas automaticamente neste navegador.</p>
            {items.map((item) => (
              <div key={item.id} className="glass-card rounded-xl p-5 grid gap-3 md:grid-cols-12 items-end">
                <label className="md:col-span-4 font-body text-xs text-muted-foreground">Nome
                  <input className={inputCls} value={item.name} onChange={(e) => update(item.id, { name: e.target.value })} />
                </label>
                <label className="md:col-span-2 font-body text-xs text-muted-foreground">Categoria
                  <select className={inputCls} value={item.category} onChange={(e) => update(item.id, { category: e.target.value as CatalogCategory })}>
                    {(Object.keys(CATEGORY_LABELS) as CatalogCategory[]).map((k) => <option key={k} value={k}>{CATEGORY_LABELS[k]}</option>)}
                  </select>
                </label>
                <label className="md:col-span-2 font-body text-xs text-muted-foreground">Valor normal (R$)
                  <input type="number" min={0} className={`${inputCls} font-mono`} value={item.regularPrice} onChange={(e) => update(item.id, { regularPrice: Number(e.target.value) })} />
                </label>
                <label className="md:col-span-2 font-body text-xs text-muted-foreground">Black Friday (R$)
                  <input type="number" min={0} className={`${inputCls} font-mono`} value={item.promoPrice} onChange={(e) => update(item.id, { promoPrice: Number(e.target.value) })} />
                </label>
                <div className="md:col-span-2 flex items-center gap-3 font-body text-xs text-muted-foreground">
                  <label className="flex items-center gap-1.5"><input type="checkbox" checked={item.promoActive} onChange={(e) => update(item.id, { promoActive: e.target.checked })} /> Promoção</label>
                  <label className="flex items-center gap-1.5"><input type="checkbox" checked={item.fromPrice} onChange={(e) => update(item.id, { fromPrice: e.target.checked })} /> "A partir de"</label>
                  <button aria-label="Remover serviço" onClick={() => setItems((p) => p.filter((i) => i.id !== item.id))} className="ml-auto text-destructive hover:opacity-80"><Trash2 size={16} /></button>
                </div>
                <label className="md:col-span-6 font-body text-xs text-muted-foreground">Descrição
                  <input className={inputCls} value={item.description} onChange={(e) => update(item.id, { description: e.target.value })} />
                </label>
                <label className="md:col-span-6 font-body text-xs text-muted-foreground">Entregáveis (separados por vírgula)
                  <input className={inputCls} value={item.deliverables.join(", ")} onChange={(e) => update(item.id, { deliverables: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
                </label>
              </div>
            ))}
          </div>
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
                const off = discountPercent(item);
                return (
                  <motion.div key={item.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className={`glass-card rounded-xl p-7 flex flex-col relative transition-colors hover:border-primary/40 ${item.promoActive ? "border-gold/30" : ""}`}>
                    {item.promoActive && (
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
                      {item.promoActive && item.regularPrice > item.promoPrice && (
                        <p className="font-mono text-sm text-muted-foreground line-through">De {formatBRL(item.regularPrice)}</p>
                      )}
                      <p className="font-mono text-2xl font-bold text-foreground mb-4">
                        {item.fromPrice && <span className="text-xs font-normal text-muted-foreground mr-1">a partir de</span>}
                        <span className={item.promoActive ? "text-gold" : ""}>{formatBRL(currentPrice(item))}</span>
                      </p>
                      <a href={whatsappLink(item)} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppConversion}
                        className="w-full bg-gradient-primary text-primary-foreground font-body font-semibold text-sm px-5 py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                        <MessageCircle size={18} /> Contratar no WhatsApp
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
