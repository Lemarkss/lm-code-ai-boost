import { describe, expect, it } from "vitest";
import {
  DEFAULT_CATALOG,
  currentPrice,
  discountPercent,
  hasVisiblePrice,
  isBlackFridayActive,
  whatsappLink,
} from "@/lib/catalog";

const duringCampaign = new Date("2026-11-26T12:00:00-03:00");

describe("campanha Black Friday do site", () => {
  it("oferece o site para empresas e lojas de R$ 950 por R$ 599", () => {
    const site = DEFAULT_CATALOG.find((item) => item.id === "site")!;
    expect([site.regularPrice, site.promoPrice]).toEqual([950, 599]);
    expect(currentPrice(site, duringCampaign)).toBe(599);
    expect(discountPercent(site, duringCampaign)).toBe(37);
  });

  it("encerra a campanha após 01 de dezembro de 2026", () => {
    expect(isBlackFridayActive(new Date("2026-12-01T23:59:59-03:00"))).toBe(true);
    expect(isBlackFridayActive(new Date("2026-12-02T00:00:00-03:00"))).toBe(false);
    const site = DEFAULT_CATALOG.find((item) => item.id === "site")!;
    expect(currentPrice(site, new Date("2026-12-02T00:00:00-03:00"))).toBe(950);
  });

  it("leva o nome e o valor promocional do site para o WhatsApp", () => {
    const site = DEFAULT_CATALOG.find((item) => item.id === "site")!;
    const link = whatsappLink(site, duringCampaign);
    const message = decodeURIComponent(link.split("text=")[1]);
    expect(link).toContain("wa.me/5564992049525");
    expect(message).toContain("Site para Empresas e Lojas");
    expect(message).toContain("599");
  });

  it("não informa preço de aplicativos, sistemas ou demais serviços", () => {
    const otherServices = DEFAULT_CATALOG.filter((item) => item.id !== "site");
    for (const item of otherServices) {
      const message = decodeURIComponent(whatsappLink(item, duringCampaign).split("text=")[1]);
      expect(hasVisiblePrice(item)).toBe(false);
      expect(message).not.toContain("R$");
      expect(message).not.toContain(String(item.regularPrice));
    }
  });
});
