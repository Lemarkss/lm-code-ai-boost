import { Link } from "react-router-dom";
import { trackWhatsAppConversion } from "@/lib/adsTracking";
import logoAsset from "@/assets/lm-code-logo-transparent.png.asset.json";
import { MEDIA_FILES, useMediaUrl } from "@/lib/mediaBucket";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Catálogo & Black Friday", href: "#catalogo" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Contato", href: "#contato" },
  { label: "Editar Valores & Ofertas", href: "#editar-valores" },
];

const Footer = () => {
  const logoAssetUrl = useMediaUrl(MEDIA_FILES.logo, logoAsset.url);
  return (
    <footer className="border-t border-border/30 py-10">
      <div className="container mx-auto px-4 grid gap-8 md:grid-cols-3 items-start">
        <div className="flex flex-col items-center md:items-start gap-2">
          <img src={logoAssetUrl} alt="LM CODE Soluções em Software" className="h-20 w-auto" />
          <p className="font-body text-xs text-muted-foreground">Software sob medida e Inteligência Artificial para negócios.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-body text-xs text-muted-foreground hover:text-primary transition-colors">{l.label}</a>
          ))}
        </nav>
        <div className="flex flex-col items-center md:items-end gap-2 font-body text-xs">
          <a href="https://wa.me/5564992049525" target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppConversion} className="text-muted-foreground hover:text-primary transition-colors">
            WhatsApp: <span className="font-mono">(64) 99204-9525</span>
          </a>
          <a href="mailto:lemarksss321@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">lemarksss321@gmail.com</a>
          <Link to="/privacidade" className="text-muted-foreground hover:text-primary transition-colors">Privacidade</Link>
        </div>
      </div>
      <p className="font-body text-xs text-muted-foreground text-center mt-8">
        © {new Date().getFullYear()} LM CODE Soluções em Software. Todos os direitos reservados.
      </p>
    </footer>
  );
};

export default Footer;
