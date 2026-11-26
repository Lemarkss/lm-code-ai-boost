import { Loader2, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import {
  CATEGORY_LABELS,
  CatalogCategory,
  CatalogItem,
  DEFAULT_CATALOG,
} from "@/lib/catalog";

interface CatalogEditorProps {
  items: CatalogItem[];
  onChange: (items: CatalogItem[]) => void;
  onSave: () => void;
  saving: boolean;
  dirty: boolean;
}

const inputCls = "w-full bg-background/60 border border-border rounded-md px-3 py-2 font-body text-sm text-foreground focus:outline-none focus:border-primary";

const CatalogEditor = ({ items, onChange, onSave, saving, dirty }: CatalogEditorProps) => {
  const update = (id: string, patch: Partial<CatalogItem>) =>
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const addItem = () => onChange([...items, {
    id: `novo-${Date.now()}`,
    icon: "Sparkles",
    name: "Novo serviço",
    category: "web",
    description: "Descreva o problema que este serviço resolve.",
    deliverables: ["Entregável 1"],
    regularPrice: 1000,
    promoPrice: 790,
    fromPrice: false,
    promoActive: true,
  }]);

  const restore = () => {
    if (confirm("Restaurar todos os valores padrão sugeridos?")) {
      onChange(DEFAULT_CATALOG.map((item) => ({ ...item, deliverables: [...item.deliverables] })));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 justify-end">
        <button type="button" onClick={onSave} disabled={saving || !dirty} className="flex items-center gap-2 bg-gradient-primary text-primary-foreground font-body text-sm font-semibold px-4 py-2 rounded-lg disabled:opacity-50">
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? "Salvando..." : dirty ? "Salvar alterações" : "Alterações salvas"}
        </button>
        <button type="button" onClick={addItem} className="flex items-center gap-2 border border-primary/50 text-foreground font-body text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary/10">
          <Plus size={16} /> Adicionar serviço
        </button>
        <button type="button" onClick={restore} className="flex items-center gap-2 border border-border text-foreground font-body text-sm px-4 py-2 rounded-lg hover:border-primary/50">
          <RotateCcw size={16} /> Restaurar valores padrão
        </button>
      </div>
      <p className="font-body text-xs text-muted-foreground text-right">Clique em “Salvar alterações” para publicar os valores para todos os visitantes.</p>
      {items.map((item) => (
        <div key={item.id} className="glass-card rounded-xl p-5 grid gap-3 md:grid-cols-12 items-end">
          <label className="md:col-span-4 font-body text-xs text-muted-foreground">Nome
            <input className={inputCls} value={item.name} onChange={(e) => update(item.id, { name: e.target.value })} />
          </label>
          <label className="md:col-span-2 font-body text-xs text-muted-foreground">Categoria
            <select className={inputCls} value={item.category} onChange={(e) => update(item.id, { category: e.target.value as CatalogCategory })}>
              {(Object.keys(CATEGORY_LABELS) as CatalogCategory[]).map((key) => <option key={key} value={key}>{CATEGORY_LABELS[key]}</option>)}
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
            <button type="button" aria-label={`Remover ${item.name}`} onClick={() => onChange(items.filter((current) => current.id !== item.id))} className="ml-auto text-destructive hover:opacity-80"><Trash2 size={16} /></button>
          </div>
          <label className="md:col-span-6 font-body text-xs text-muted-foreground">Descrição
            <input className={inputCls} value={item.description} onChange={(e) => update(item.id, { description: e.target.value })} />
          </label>
          <label className="md:col-span-6 font-body text-xs text-muted-foreground">Entregáveis (separados por vírgula)
            <input className={inputCls} value={item.deliverables.join(", ")} onChange={(e) => update(item.id, { deliverables: e.target.value.split(",").map((value) => value.trim()).filter(Boolean) })} />
          </label>
        </div>
      ))}
    </div>
  );
};

export default CatalogEditor;
