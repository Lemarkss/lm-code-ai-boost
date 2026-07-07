import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, LogIn, UserPlus } from "lucide-react";
import logoAsset from "@/assets/lm-code-logo.png.asset.json";

const Auth = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && user) navigate("/admin", { replace: true });
  }, [user, authLoading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        toast.success("Conta criada! Verifique seu e-mail para confirmar.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Login realizado!");
        navigate("/admin", { replace: true });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao autenticar";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "#0f121c" }}>
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <img src={logoAsset.url} alt="LM CODE" className="h-20 w-auto" />
        </div>
        <div className="glass-card rounded-2xl p-8">
          <h1 className="font-display text-2xl font-bold text-foreground mb-2 text-center">
            {mode === "signin" ? "Acesso Admin" : "Criar Conta Admin"}
          </h1>
          <p className="font-body text-sm text-muted-foreground text-center mb-6">
            {mode === "signin"
              ? "Entre para gerenciar seu portfólio"
              : "Cadastre-se para gerenciar o portfólio"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div>
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
            </div>
            <Button type="submit" className="w-full bg-gradient-primary" disabled={submitting}>
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : mode === "signin" ? (
                <>
                  <LogIn className="h-4 w-4 mr-2" /> Entrar
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4 mr-2" /> Criar Conta
                </>
              )}
            </Button>
          </form>

          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-6 w-full font-body text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            {mode === "signin"
              ? "Não tem conta? Criar uma"
              : "Já tem conta? Entrar"}
          </button>
        </div>

        <p className="text-center mt-6 font-body text-xs text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">← Voltar ao site</a>
        </p>
      </div>
    </div>
  );
};

export default Auth;
