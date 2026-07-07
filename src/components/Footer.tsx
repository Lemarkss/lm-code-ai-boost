import logoAsset from "@/assets/lm-code-logo.png.asset.json";

const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative">
          <div className="absolute inset-0 -m-3 rounded-2xl bg-primary/20 blur-2xl opacity-70" aria-hidden="true" />
          <img src={logoAsset.url} alt="LM CODE Soluções em Software" className="relative h-16 w-auto rounded-lg" />
        </div>
        <p className="font-body text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} LM CODE Soluções em Software. Todos os direitos reservados.
        </p>
        <div className="flex gap-4">
          <a href="https://wa.me/5564992049525" target="_blank" rel="noopener noreferrer" className="font-body text-xs text-muted-foreground hover:text-primary transition-colors">
            WhatsApp
          </a>
          <a href="mailto:contato@lmaxion.com" className="font-body text-xs text-muted-foreground hover:text-primary transition-colors">
            E-mail
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
