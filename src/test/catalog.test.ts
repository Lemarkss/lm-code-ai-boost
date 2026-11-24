import { describe, it, expect } from "vitest";
import { DEFAULT_CATALOG, discountPercent, whatsappLink } from "@/lib/catalog";

describe("catálogo Black Friday", () => {
  it("landing page sai de R$ 2.490 por R$ 1.490", () => {
    const lp = DEFAULT_CATALOG.find((i) => i.id === "landing")!;
    expect([lp.regularPrice, lp.promoPrice]).toEqual([2490, 1490]);
    expect(discountPercent(lp)).toBe(40);
  });
  it("mensagem do WhatsApp leva nome e valor do serviço", () => {
    const lp = DEFAULT_CATALOG.find((i) => i.id === "landing")!;
    const msg = decodeURIComponent(whatsappLink(lp).split("text=")[1]);
    expect(whatsappLink(lp)).toContain("wa.me/5564992049525");
    expect(msg).toContain("Landing Page de Alta Conversão");
    expect(msg).toContain("1.490");
  });
  it("sem promoção usa o valor normal e sem desconto", () => {
    const lp = { ...DEFAULT_CATALOG[0], promoActive: false };
    expect(discountPercent(lp)).toBe(0);
    expect(decodeURIComponent(whatsappLink(lp))).toContain("2.490");
  });
});
