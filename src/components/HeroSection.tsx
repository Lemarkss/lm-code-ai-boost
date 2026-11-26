import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { trackWhatsAppConversion } from "@/lib/adsTracking";
import { useCatalog } from "@/hooks/useCatalog";
import { currentPrice, formatBRL, isBlackFridayActive, SITE_CATALOG_ID } from "@/lib/catalog";
import BlackFridayBadge from "@/components/BlackFridayBadge";
import heroBg from "@/assets/hero-bg.jpg";

const WHATSAPP_LINK = "https://wa.me/5564992049525";

const HeroSection = () => {
  const { items } = useCatalog();
  const site = items.find((item) => item.id === SITE_CATALOG_ID);
  const campaignActive = Boolean(site?.promoActive && isBlackFridayActive());

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/70" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

      <div className="relative z-10 container mx-auto px-4 py-28 text-center">
        {campaignActive && site && (
          <motion.a
            href="#catalogo"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card mb-8 inline-flex flex-col items-center gap-4 rounded-2xl border-gold/40 px-6 py-5 transition-colors hover:border-gold/70 md:px-8"
          >
            <BlackFridayBadge />
            <span className="font-body text-sm font-semibold uppercase tracking-wider text-foreground">
              Sites para empresas e lojas
            </span>
            <span className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
              <span className="font-mono text-sm text-muted-foreground line-through">De {formatBRL(site.regularPrice)}</span>
              <span className="font-mono text-3xl font-bold text-gold">por {formatBRL(currentPrice(site))}</span>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-gold">Somente até 01 de dezembro</span>
          </motion.a>
        )}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block font-body text-sm font-medium text-primary tracking-widest uppercase mb-6 glow-text">
            Soluções em Software & IA
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          <span className="text-foreground">Software sob medida</span>
          <br />
          <span className="text-gradient">para transformar seu negócio</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Sistemas personalizados, sites, landing pages, aplicativos, agentes de IA, automações inteligentes,
          implementação de IA em empresas, treinamentos e palestras — da ideia à entrega.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsAppConversion}
            className="bg-gradient-primary text-primary-foreground font-body font-semibold px-8 py-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity animate-pulse-glow"
          >
            <MessageCircle size={20} />
            Solicitar Proposta no WhatsApp
          </a>
          <a
            href="#catalogo"
            className={`font-body font-semibold px-8 py-4 rounded-lg flex items-center gap-2 transition-colors ${campaignActive ? "text-gold border border-gold/50 hover:bg-gold/10" : "text-foreground border border-border hover:border-primary/50"}`}
          >
            {campaignActive ? "Explorar Catálogo & Black Friday" : "Explorar Catálogo"}
            <ArrowRight size={18} />
          </a>
          <a
            href="#portfolio"
            className="font-body text-foreground border border-border hover:border-primary/50 px-8 py-4 rounded-lg flex items-center gap-2 transition-colors"
          >
            Ver Portfólio
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex justify-center pt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
