import { Sparkles } from "lucide-react";

const BlackFridayBadge = () => (
  <span
    aria-label="Black Friday LM Code 2026"
    className="inline-flex items-center gap-3 rounded-lg border border-gold/50 bg-gold/10 px-4 py-2 text-gold"
  >
    <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-gold/60 bg-gold font-display text-sm font-bold text-gold-foreground">
      BF
      <Sparkles size={12} className="absolute -right-1.5 -top-1.5 text-gold" />
    </span>
    <span className="text-left leading-none">
      <span className="block font-display text-sm font-bold tracking-[0.14em]">BLACK FRIDAY</span>
      <span className="mt-1.5 block font-mono text-[10px] tracking-[0.24em]">LM CODE • 2026</span>
    </span>
  </span>
);

export default BlackFridayBadge;
