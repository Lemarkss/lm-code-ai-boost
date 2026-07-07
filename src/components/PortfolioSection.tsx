import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Layers,
  Sparkles,
  Brain,
  Globe,
  Smartphone,
  LayoutGrid,
} from "lucide-react";

/* ============================================================
 * PORTFÓLIO — PAINEL DE DEMONSTRAÇÃO COMERCIAL
 * ------------------------------------------------------------
 * Para adicionar um novo app, basta duplicar um objeto abaixo
 * dentro de `portfolioItems` e preencher os campos:
 *
 *   {
 *     id: 7,
 *     title: "Nome do App",
 *     description: "O que ele faz e para quem serve.",
 *     image: "/caminho-da-imagem.png",   // coloque a imagem em /public
 *     tags: ["React", "Node"],
 *     category: "app",                    // app | web | ia | sistema
 *     link: "https://link-do-app.com",
 *     icon: Smartphone,
 *   }
 * ============================================================ */

export type PortfolioCategory = "app" | "web" | "ia" | "sistema";

/**
 * Mídia da demonstração:
 * - type: "image" → renderiza <img>
 * - type: "video" → renderiza <video> (autoplay silencioso, loop)
 *   Aceita arquivos locais (ex: "/demos/app1.mp4") ou URLs externas (mp4/webm).
 * - type: "youtube" → renderiza iframe do YouTube. Use o ID do vídeo
 *   (ex: "dQw4w9WgXcQ") ou a URL completa.
 *
 * poster: (opcional) imagem de capa para vídeos.
 */
export type PortfolioMedia =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster?: string }
  | { type: "youtube"; src: string; poster?: string };

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  media: PortfolioMedia;
  tags: string[];
  category: PortfolioCategory;
  link?: string;
  icon: React.ElementType;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Assistente Virtual FinTech",
    description:
      "Chatbot inteligente integrado a sistemas bancários para atendimento ao cliente, análise de transações e suporte a investimentos com NLP avançado.",
    media: { type: "image", src: "/placeholder.svg" },
    tags: ["NLP", "OpenAI", "Node.js", "React"],
    category: "ia",
    link: "#",
    icon: Brain,
  },
  {
    id: 2,
    title: "App de Gestão Empresarial",
    description:
      "Aplicativo mobile e web para gestão empresarial com dashboard preditivo, recomendações automáticas de estoque e análise de vendas em tempo real.",
    media: { type: "image", src: "/placeholder.svg" },
    tags: ["Flutter", "Python", "TensorFlow", "Firebase"],
    category: "app",
    link: "#",
    icon: Smartphone,
  },
  {
    id: 3,
    title: "Agente de Atendimento Automático",
    description:
      "Agente autônomo de IA para e-commerce que resolve 85% dos chamados sem intervenção humana, integrado às principais plataformas de vendas.",
    media: { type: "image", src: "/placeholder.svg" },
    tags: ["LangChain", "RAG", "APIs", "Docker"],
    category: "ia",
    link: "#",
    icon: Sparkles,
  },
  {
    id: 4,
    title: "Plataforma de Análise de Dados",
    description:
      "SaaS para visualização e análise preditiva de dados corporativos com modelos de machine learning e relatórios automatizados.",
    media: { type: "image", src: "/placeholder.svg" },
    tags: ["Python", "Pandas", "Plotly", "AWS"],
    category: "sistema",
    link: "#",
    icon: Code2,
  },
  {
    id: 5,
    title: "Site Institucional com IA Generativa",
    description:
      "Website corporativo com integração de IA generativa para criação de conteúdo dinâmico, SEO inteligente e personalização de experiência.",
    media: { type: "image", src: "/placeholder.svg" },
    tags: ["Next.js", "Vercel AI", "Tailwind", "Stripe"],
    category: "web",
    link: "#",
    icon: Globe,
  },
  {
    id: 6,
    title: "Sistema de Recomendação",
    description:
      "Motor de recomendação baseado em comportamento do usuário para plataforma de streaming, aumentando engajamento em 40%.",
    media: { type: "image", src: "/placeholder.svg" },
    tags: ["PyTorch", "FastAPI", "Redis", "Kafka"],
    category: "sistema",
    link: "#",
    icon: Layers,
  },
];

/** Extrai o ID de um vídeo do YouTube a partir de várias formas de URL. */
const getYoutubeId = (input: string): string => {
  if (!input.includes("http") && !input.includes("/")) return input;
  try {
    const url = new URL(input);
    if (url.hostname.includes("youtu.be")) return url.pathname.slice(1);
    const v = url.searchParams.get("v");
    if (v) return v;
    const parts = url.pathname.split("/");
    return parts[parts.length - 1];
  } catch {
    return input;
  }
};

const PortfolioMediaView = ({
  media,
  title,
}: {
  media: PortfolioMedia;
  title: string;
}) => {
  if (media.type === "video") {
    return (
      <video
        src={media.src}
        poster={media.poster}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    );
  }
  if (media.type === "youtube") {
    const id = getYoutubeId(media.src);
    return (
      <iframe
        src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&rel=0`}
        title={title}
        className="w-full h-full"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <img
      src={media.src}
      alt={title}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      loading="lazy"
    />
  );
};

const categories: { value: PortfolioCategory | "all"; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "app", label: "Aplicativos" },
  { value: "web", label: "Sites & Web" },
  { value: "ia", label: "Agentes & IA" },
  { value: "sistema", label: "Sistemas" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

const PortfolioSection = () => {
  const [active, setActive] = useState<PortfolioCategory | "all">("all");

  const filtered = useMemo(
    () => (active === "all" ? portfolioItems : portfolioItems.filter((p) => p.category === active)),
    [active]
  );

  const stats = useMemo(
    () => ({
      total: portfolioItems.length,
      apps: portfolioItems.filter((p) => p.category === "app").length,
      ia: portfolioItems.filter((p) => p.category === "ia").length,
      web: portfolioItems.filter((p) => p.category === "web").length,
    }),
    []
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
            Explore aplicativos, sistemas e agentes que desenvolvemos.
            Cada projeto pode ser visualizado em detalhes e acessado diretamente.
          </p>
        </motion.div>

        {/* Stats bar */}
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

        {/* Filter tabs */}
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

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="glass-card rounded-xl overflow-hidden group hover:border-primary/40 transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/30 to-transparent" />
                  <div className="absolute top-3 left-3 text-[10px] font-body uppercase tracking-widest px-2.5 py-1 rounded-full bg-background/70 backdrop-blur border border-border/50 text-muted-foreground">
                    {categories.find((c) => c.value === project.category)?.label}
                  </div>
                  <div className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-lg">
                    <project.icon size={18} className="text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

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

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 font-body text-sm font-semibold text-primary-foreground bg-gradient-primary px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink size={14} />
                      Abrir Demonstração
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center font-body text-muted-foreground mt-12">
            Nenhum projeto nesta categoria ainda.
          </p>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;
