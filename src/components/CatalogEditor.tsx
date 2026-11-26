import { Loader2, Save } from "lucide-react";
import { CatalogItem, SITE_CATALOG_ID } from "@/lib/catalog";

interface CatalogEditorProps {
  items: CatalogItem[];
  onChange: (items: CatalogItem[]) => void;
  onSave: () => void;
  saving: boolean;
  dirty: boolean;
}

const inputCls = "w-full bg-background/60 border border-border rounded-md px-3 py-2 font-mono text-lg text-foreground focus:outline-none focus:border-primary";

const CatalogEditor = ({ items, onChange, onSave, saving, dirty }: CatalogEditorProps) => {
  const site = items.find((item) => item.id === SITE_CATALOG_ID);
  if (!site) return <p className="font-body text-sm text-muted-foreground">Carregando o valor do site...</p>;

  const update = (patch: Partial<CatalogItem>) =>
    onChange(items.map((item) => (item.id === SITE_CATALOG_ID ? { ...item, ...patch } : item)));

  return (
    <div className="glass-card rounded-xl p-6 space-y-6">
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground">{site.name}</h3>
        <p className="font-body text-sm text-muted-foreground mt-1">
          Somente os valores do site podem ser editados. Os demais serviços são apresentados sem preço.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="font-body text-xs text-muted-foreground space-y-2">
          <span>Valor normal do site (R$)</span>
          <input
            aria-label="Valor normal do site (R$)"
            type="number"
            min={0}
            className={inputCls}
            value={site.regularPrice}
            onChange={(event) => update({ regularPrice: Number(event.target.value) })}
          />
        </label>
        <label className="font-body text-xs text-muted-foreground space-y-2">
          <span>Valor Black Friday do site (R$)</span>
          <input
            aria-label="Valor Black Friday do site (R$)"
            type="number"
            min={0}
            className={inputCls}
            value={site.promoPrice}
            onChange={(event) => update({ promoPrice: Number(event.target.value) })}
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-body text-xs text-muted-foreground">
          A oferta de Black Friday fica visível somente até 01 de dezembro de 2026.
        </p>
        <button
          type="button"
          onClick={onSave}
          disabled={saving || !dirty}
          className="flex items-center gap-2 bg-gradient-primary text-primary-foreground font-body text-sm font-semibold px-4 py-2 rounded-lg disabled:opacity-50"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? "Salvando..." : dirty ? "Salvar valor do site" : "Valor salvo"}
        </button>
      </div>
    </div>
  );
};

export default CatalogEditor;
