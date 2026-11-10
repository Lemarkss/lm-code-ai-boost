import { beforeEach, describe, expect, it, vi } from "vitest";

const permission = vi.hoisted(() => ({ allowed: false }));
vi.mock("../lib/adsConsent", () => ({
  isMeasurementAllowed: () => permission.allowed,
  onConsentChange: vi.fn(),
  resolveConsentState: () => new Promise(() => {}),
}));

describe("Pixel da Meta", () => {
  beforeEach(() => {
    vi.resetModules();
    permission.allowed = false;
    delete window.fbq;
    delete window._fbq;
    document.head.innerHTML = "";
  });

  it("não carrega nem envia quando a publicidade está bloqueada", async () => {
    const { syncMetaPixel } = await import("../lib/metaPixel");
    syncMetaPixel();
    expect(window.fbq).toBeUndefined();
    expect(document.head.querySelector("script")).toBeNull();
  });

  it("inicializa o ID solicitado e envia somente um PageView", async () => {
    permission.allowed = true;
    const { syncMetaPixel } = await import("../lib/metaPixel");
    syncMetaPixel();
    syncMetaPixel();
    expect(window.fbq?.queue.filter((args) => args[0] === "init")).toEqual([
      ["init", "1155820266796256", {}, { agent: "lovable" }],
    ]);
    expect(window.fbq?.queue.filter((args) => args[0] === "track")).toEqual([["track", "PageView"]]);
    expect(document.head.querySelectorAll("script")).toHaveLength(1);
  });

  it("revoga imediatamente quando o visitante recusa", async () => {
    permission.allowed = true;
    const { syncMetaPixel } = await import("../lib/metaPixel");
    syncMetaPixel();
    permission.allowed = false;
    syncMetaPixel();
    expect(window.fbq?.queue.at(-1)).toEqual(["consent", "revoke"]);
  });
});