import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Sparkles,
  Brain,
  Globe,
  Smartphone,
  LayoutGrid,
  Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Category = "app" | "web" | "ia" | "sistema";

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

const categories: { value: Category | "all"; label: string; icon: React.ElementType }[] = [
  { value: "all", label: "Todos", icon: LayoutGrid },
  { value: "app", label: "Aplicativos", icon: Smartphone },
  { value: "web", label: "Sites & Web", icon: Globe },
  { value: "ia", label: "Agentes & IA", icon: Brain },
  { value: "sistema", label: "Sistemas", icon: Code2 },
];

const iconFor = (cat: string): React.ElementType => {
  switch (cat) {
    case "app":
      return Smartphone;
    case "web":
      return Globe;
    case "ia":
      return Brain;
    case "sistema":
      return Code2;
    default:
      return Sparkles;
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

const PortfolioSection = () => {
  const [apps, setApps] = useState<PortfolioApp[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Category | "all">("all");

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from("portfolio_apps")
        .select("*")
        .order("featured", { ascending: false })
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (!error && data) setApps(data);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = useMemo(
    () => (active === "all" ? apps : apps.filter((p) => p.category === active)),
    [active, apps]
  );

  const stats = useMemo(
    () => ({
      total: apps.length,
      apps: apps.filter((p) => p.category === "app").length,
      ia: apps.filter((p) => p.category === "ia").length,
      web: apps.filter((p) => p.category === "web").length,
    }),
    [apps]
  );

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-body text-sm text-primary tracking-widest uppercase">
            Painel de Demonstração
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
            Portfólio <span className="text-gradient">Virtual</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Explore os aplicativos que desenvolvemos. Clique em qualquer card para abrir o app.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-4 md:p-6 mb-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Projetos", value: stats.total, icon: LayoutGrid },
            { label: "Aplicativos", value: stats.apps, icon: Smartphone },
            { label: "Agentes IA", value: stats.ia, icon: Brain },
            { label: "Sites & Web", value: stats.web, icon: Globe },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                <s.icon size={18} className="text-primary-foreground" />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-gradient leading-none">
                  {s.value}
                </div>
                <div className="font-body text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = active === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActive(cat.value)}
                className={`font-body text-sm px-4 py-2 rounded-full border transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-primary text-primary-foreground border-transparent shadow-lg"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : apps.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-body text-muted-foreground mb-2">
              Nenhum aplicativo cadastrado ainda.
            </p>
            <p className="font-body text-sm text-muted-foreground">
              Novos projetos aparecerão aqui em breve.
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => {
                const Icon = iconFor(project.category);
                const catLabel =
                  categories.find((c) => c.value === project.category)?.label ?? project.category;
                return (
                  <motion.a
                    layout
                    key={project.id}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    custom={i}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    className="glass-card rounded-xl overflow-hidden group hover:border-primary/40 transition-all duration-300 flex flex-col cursor-pointer"
                  >
                    <div className="relative h-48 overflow-hidden bg-muted/30">
                      {project.image_url ? (
                        <img
                          src={project.image_url}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Icon size={48} className="text-primary/30" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/30 to-transparent" />
                      <div className="absolute top-3 left-3 text-[10px] font-body uppercase tracking-widest px-2.5 py-1 rounded-full bg-background/70 backdrop-blur border border-border/50 text-muted-foreground">
                        {catLabel}
                      </div>
                      {project.featured && (
                        <div className="absolute bottom-3 left-3 text-[10px] font-body uppercase tracking-widest px-2.5 py-1 rounded-full bg-gradient-primary text-primary-foreground">
                          Destaque
                        </div>
                      )}
                      <div className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-lg">
                        <Icon size={18} className="text-primary-foreground" />
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                        {project.description}
                      </p>

                      {project.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs font-body px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <span className="inline-flex items-center justify-center gap-2 font-body text-sm font-semibold text-primary-foreground bg-gradient-primary px-4 py-2.5 rounded-lg group-hover:opacity-90 transition-opacity">
                        <ExternalLink size={14} />
                        Abrir Aplicativo
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && apps.length > 0 && filtered.length === 0 && (
          <p className="text-center font-body text-muted-foreground mt-12">
            Nenhum projeto nesta categoria ainda.
          </p>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;
