import { motion } from "framer-motion";
import { ExternalLink, Code2, Layers, Sparkles, Brain, Globe } from "lucide-react";

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  icon: React.ElementType;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Assistente Virtual FinTech",
    description:
      "Chatbot inteligente integrado a sistemas bancários para atendimento ao cliente, análise de transações e suporte a investimentos com NLP avançado.",
    image: "/placeholder.svg",
    tags: ["NLP", "OpenAI", "Node.js", "React"],
    link: "#",
    icon: Brain,
  },
  {
    id: 2,
    title: "App de Gestão com IA",
    description:
      "Aplicativo mobile e web para gestão empresarial com dashboard preditivo, recomendações automáticas de estoque e análise de vendas em tempo real.",
    image: "/placeholder.svg",
    tags: ["Flutter", "Python", "TensorFlow", "Firebase"],
    link: "#",
    icon: Layers,
  },
  {
    id: 3,
    title: "Agente de Atendimento Automático",
    description:
      "Agente autônomo de IA para e-commerce que resolve 85% dos chamados sem intervenção humana, integrado às principais plataformas de vendas.",
    image: "/placeholder.svg",
    tags: ["LangChain", "RAG", "APIs", "Docker"],
    link: "#",
    icon: Sparkles,
  },
  {
    id: 4,
    title: "Plataforma de Análise de Dados",
    description:
      "SaaS para visualização e análise preditiva de dados corporativos com modelos de machine learning e relatórios automatizados.",
    image: "/placeholder.svg",
    tags: ["Python", "Pandas", "Plotly", "AWS"],
    link: "#",
    icon: Code2,
  },
  {
    id: 5,
    title: "Site Institucional com IA Generativa",
    description:
      "Website corporativo com integração de IA generativa para criação de conteúdo dinâmico, SEO inteligente e personalização de experiência do usuário.",
    image: "/placeholder.svg",
    tags: ["Next.js", "Vercel AI", "Tailwind", "Stripe"],
    link: "#",
    icon: Globe,
  },
  {
    id: 6,
    title: "Sistema de Recomendação Personalizada",
    description:
      "Motor de recomendação baseado em comportamento do usuário para plataforma de streaming de conteúdo, aumentando engajamento em 40%.",
    image: "/placeholder.svg",
    tags: ["PyTorch", "FastAPI", "Redis", "Kafka"],
    link: "#",
    icon: Brain,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm text-primary tracking-widest uppercase">
            Nossos Trabalhos
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
            Portfólio de <span className="text-gradient">Projetos</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Aplicações, agentes e soluções em IA que desenvolvemos para impulsionar negócios.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((project, i) => (
            <motion.div
              key={project.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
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

                {/* Tags */}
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

                {/* Link */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={14} />
                    Ver Projeto
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
