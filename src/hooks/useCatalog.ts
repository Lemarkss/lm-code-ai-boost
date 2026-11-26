import { Dispatch, SetStateAction, useCallback, useEffect, useState } from "react";
import { CatalogItem, DEFAULT_CATALOG, fetchCatalog, saveCatalog } from "@/lib/catalog";

const defaultItems = () => DEFAULT_CATALOG.map((item) => ({ ...item, deliverables: [...item.deliverables] }));

export const useCatalog = () => {
  const [items, setItemsState] = useState<CatalogItem[]>(defaultItems);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const catalog = await fetchCatalog();
      setItemsState(catalog);
      setDirty(false);
      setError("");
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : "Não foi possível carregar os serviços.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void reload(); }, [reload]);

  const setItems: Dispatch<SetStateAction<CatalogItem[]>> = useCallback((update) => {
    setItemsState(update);
    setDirty(true);
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    try {
      await saveCatalog(items);
      setDirty(false);
      setError("");
    } finally {
      setSaving(false);
    }
  }, [items]);

  return { items, setItems, loading, saving, dirty, error, save, reload };
};
