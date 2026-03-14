import { motion } from "framer-motion";
import { Target, Zap, Shield } from "lucide-react";

const pillars = [
  { icon: Target, title: "Missão", text: "Democratizar o acesso à inteligência artificial para empresas de todos os portes, gerando resultados mensuráveis e crescimento sustentável." },
  { icon: Zap, title: "Inovação", text: "Utilizamos as tecnologias mais avançadas do mercado para criar soluções sob medida que realmente transformam negócios." },
  { icon: Shield, title: "Confiança", text: "Compromisso com ética, segurança de dados e transparência em cada projeto que realizamos." },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-body text-sm text-primary tracking-widest uppercase">Quem somos</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-3 mb-6 text-foreground">
              Sobre a <span className="text-gradient">LmAxion</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Fundada em 2025, a <strong className="text-foreground">LmAxion Consultoria Estratégica AI Consulting</strong> nasceu com 
              o propósito de ajudar empresas a alavancarem seus negócios por meio da consultoria estratégica e serviços 
              de inteligência artificial de ponta.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Atuamos desde o diagnóstico até a implementação, criando assistentes virtuais, agentes inteligentes, 
              aplicativos personalizados e estratégias de automação que geram resultados reais e mensuráveis.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-gradient">2025</span>
                <p className="font-body text-xs text-muted-foreground mt-1">Fundação</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-gradient">100%</span>
                <p className="font-body text-xs text-muted-foreground mt-1">Foco em IA</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-gradient">GO</span>
                <p className="font-body text-xs text-muted-foreground mt-1">Goiânia</p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card rounded-xl p-6 flex gap-5 items-start hover:border-primary/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                  <pillar.icon size={22} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground mb-1">{pillar.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{pillar.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
