import { useEffect, useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import {
  Loader2,
  LogOut,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Upload,
  X,
  ShieldAlert,
} from "lucide-react";
import logoAsset from "@/assets/lm-code-logo.png.asset.json";

interface PortfolioApp {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  link: string;
  category: string;
  tags: string[];
  featured: boolean;
  display_order: number;
}

const CATEGORIES = [
  { value: "app", label: "Aplicativo" },
  { value: "web", label: "Site / Web" },
  { value: "ia", label: "Agente / IA" },
  { value: "sistema", label: "Sistema" },
];

const emptyForm = {
  title: "",
  description: "",
  image_url: "",
  link: "",
  category: "app",
  tags: "",
  featured: false,
  display_order: 0,
};

const Admin = () => {
  const navigate = useNavigate();
  const { user, isAdmin, loading, signOut } = useAuth();
  const [apps, setApps] = useState<PortfolioApp[]>([]);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate("/auth", { replace: true });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && isAdmin) fetchApps();
  }, [user, isAdmin]);

  const fetchApps = async () => {
    setFetching(true);
    const { data, error } = await supabase
      .from("portfolio_apps")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setApps(data ?? []);
    setFetching(false);
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${user!.id}/${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("app-images")
        .upload(path, file, { upsert: false });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("app-images").getPublicUrl(path);
      setForm((f) => ({ ...f, image_url: data.publicUrl }));
      toast.success("Imagem enviada!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao enviar imagem");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title,
      description: form.description,
      image_url: form.image_url || null,
      link: form.link,
      category: form.category,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featured: form.featured,
      display_order: Number(form.display_order) || 0,
    };

    try {
      if (editingId) {
        const { error } = await supabase
          .from("portfolio_apps")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
        toast.success("App atualizado!");
      } else {
        const { error } = await supabase.from("portfolio_apps").insert(payload);
        if (error) throw error;
        toast.success("App adicionado!");
      }
      resetForm();
      fetchApps();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (app: PortfolioApp) => {
    setEditingId(app.id);
    setForm({
      title: app.title,
      description: app.description,
      image_url: app.image_url ?? "",
      link: app.link,
      category: app.category,
      tags: app.tags.join(", "),
      featured: app.featured,
      display_order: app.display_order,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Excluir este app? Essa ação não pode ser desfeita.")) return;
    const { error } = await supabase.from("portfolio_apps").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("App removido");
      fetchApps();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0f121c" }}>
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (user && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "#0f121c" }}>
        <div className="glass-card rounded-2xl p-8 max-w-md text-center">
          <ShieldAlert className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="font-display text-xl font-bold text-foreground mb-3">
            Acesso restrito
          </h1>
          <p className="font-body text-sm text-muted-foreground mb-2">
            Sua conta ({user.email}) não tem permissão de administrador.
          </p>
          <p className="font-body text-xs text-muted-foreground mb-6">
            Peça a um admin para adicionar seu ID:
            <br />
            <code className="text-primary text-xs break-all">{user.id}</code>
          </p>
          <Button onClick={signOut} variant="outline" className="w-full">
            <LogOut className="h-4 w-4 mr-2" /> Sair
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0f121c" }}>
      <header className="border-b border-border/30 sticky top-0 z-40" style={{ backgroundColor: "#0f121c" }}>
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <a href="/" className="flex items-center gap-3">
            <img src={logoAsset.url} alt="LM CODE" className="h-12 w-auto" />
            <span className="font-display text-sm text-muted-foreground hidden md:inline">/ Admin</span>
          </a>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Ver site
            </a>
            <Button onClick={signOut} variant="outline" size="sm">
              <LogOut className="h-4 w-4 mr-2" /> Sair
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 py-8 max-w-5xl">
        <h1 className="font-display text-3xl font-bold text-foreground mb-6">
          Gerenciar <span className="text-gradient">Portfólio</span>
        </h1>

        {/* Form */}
        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {editingId ? "Editar aplicativo" : "Adicionar novo aplicativo"}
            </h2>
            {editingId && (
              <Button onClick={resetForm} variant="ghost" size="sm">
                <X className="h-4 w-4 mr-2" /> Cancelar edição
              </Button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  placeholder="Nome do aplicativo"
                />
              </div>
              <div>
                <Label htmlFor="link">Link do app *</Label>
                <Input
                  id="link"
                  type="url"
                  value={form.link}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                  required
                  placeholder="https://meuapp.com"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description">Descrição *</Label>
              <Textarea
                id="description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={3}
                placeholder="O que o app faz e para quem serve"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="category">Categoria</Label>
                <select
                  id="category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
                <Input
                  id="tags"
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="React, Node, IA"
                />
              </div>
              <div>
                <Label htmlFor="display_order">Ordem</Label>
                <Input
                  id="display_order"
                  type="number"
                  value={form.display_order}
                  onChange={(e) =>
                    setForm({ ...form, display_order: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            <div>
              <Label htmlFor="image">Imagem do app</Label>
              <div className="flex items-center gap-3">
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(file);
                  }}
                  disabled={uploading}
                />
                {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
              </div>
              {form.image_url && (
                <div className="mt-2 flex items-center gap-3">
                  <img
                    src={form.image_url}
                    alt="Preview"
                    className="h-20 w-32 object-cover rounded-lg border border-border"
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image_url: "" })}
                    className="text-xs text-muted-foreground hover:text-destructive"
                  >
                    Remover
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Switch
                id="featured"
                checked={form.featured}
                onCheckedChange={(v) => setForm({ ...form, featured: v })}
              />
              <Label htmlFor="featured" className="cursor-pointer">
                Destacar no portfólio
              </Label>
            </div>

            <Button type="submit" className="w-full bg-gradient-primary" disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : editingId ? (
                <>
                  <Edit className="h-4 w-4 mr-2" /> Salvar alterações
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" /> Adicionar app
                </>
              )}
            </Button>
          </form>
        </div>

        {/* List */}
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            Apps cadastrados ({apps.length})
          </h2>
          {fetching ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : apps.length === 0 ? (
            <p className="text-center text-muted-foreground py-12 font-body">
              Nenhum app cadastrado ainda. Adicione seu primeiro acima.
            </p>
          ) : (
            <div className="grid gap-3">
              {apps.map((app) => (
                <div
                  key={app.id}
                  className="glass-card rounded-xl p-4 flex items-center gap-4"
                >
                  {app.image_url ? (
                    <img
                      src={app.image_url}
                      alt={app.title}
                      className="h-16 w-24 object-cover rounded-lg shrink-0"
                    />
                  ) : (
                    <div className="h-16 w-24 rounded-lg bg-muted shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display font-semibold text-foreground truncate">
                        {app.title}
                      </h3>
                      {app.featured && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary uppercase tracking-widest">
                          Destaque
                        </span>
                      )}
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground uppercase">
                        {CATEGORIES.find((c) => c.value === app.category)?.label ?? app.category}
                      </span>
                    </div>
                    <p className="font-body text-xs text-muted-foreground truncate mt-1">
                      {app.description}
                    </p>
                    <a
                      href={app.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-xs text-primary inline-flex items-center gap-1 mt-1 hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" /> {app.link}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button onClick={() => startEdit(app)} variant="outline" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(app.id)}
                      variant="outline"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
