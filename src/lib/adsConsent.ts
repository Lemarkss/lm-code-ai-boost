// Consentimento de medição de anúncios (Google Ads) por região.
// Regiões que exigem consentimento (EEE, Reino Unido, Suíça): medição bloqueada
// até o visitante decidir no banner. Demais regiões: medição liberada, sem banner.

const STORAGE_KEY = "lmcode_ads_consent";
const CONSENT_VERSION = "v2";
const NOTICE_TEXT =
  "Utilizamos cookies e identificadores do navegador, dados de visitas e cliques, compartilhados com Google Ads e Meta para medição e otimização de anúncios. Você pode recusar ou retirar o aceite em Privacidade.";

// EEE + Reino Unido + Suíça
const CONSENT_REGIONS = new Set([
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IE",
  "IT","LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE",
  "GB","CH",
]);

export type ConsentChoice = "accepted" | "refused";

export interface ConsentRecord {
  choice: ConsentChoice;
  version: string;
  notice: string;
  timestamp: string;
  region: string;
}

type ConsentListener = (record: ConsentRecord | null) => void;
const listeners = new Set<ConsentListener>();

let cachedRegion: string | null = null;
let regionPromise: Promise<string> | null = null;
let visitRecord: ConsentRecord | null = null;

export function hasPrivacyOptOut(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getConsentRecord(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return visitRecord;
    const parsed = JSON.parse(raw) as ConsentRecord;
    if (parsed.choice !== "accepted" && parsed.choice !== "refused") return null;
    if (parsed.choice === "accepted" && parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return visitRecord;
  }
}

export function saveConsentRecord(choice: ConsentChoice, region: string): ConsentRecord {
  const record: ConsentRecord = {
    choice,
    version: CONSENT_VERSION,
    notice: NOTICE_TEXT,
    timestamp: new Date().toISOString(),
    region,
  };
  visitRecord = record;
  try {
    const previous = localStorage.getItem(STORAGE_KEY);
    if (previous) {
      const history = JSON.parse(localStorage.getItem(`${STORAGE_KEY}_history`) || "[]") as unknown[];
      localStorage.setItem(`${STORAGE_KEY}_history`, JSON.stringify([...history, JSON.parse(previous)]));
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    // armazenamento indisponível — a escolha vale apenas para esta visita
  }
  applyConsentToGtag(record);
  listeners.forEach((fn) => fn(record));
  return record;
}

export function onConsentChange(fn: ConsentListener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function applyConsentToGtag(record: ConsentRecord | null): void {
  if (typeof window.gtag !== "function") return;
  const granted = record?.choice === "accepted" && !hasPrivacyOptOut();
  window.gtag("consent", "update", {
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
    analytics_storage: granted ? "granted" : "denied",
  });
}

// Libera a medição para visitantes fora das regiões de consentimento.
export function grantConsentByDefault(region: string): void {
  if (hasPrivacyOptOut()) return;
  if (typeof window.gtag !== "function") return;
  window.gtag("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
  void region;
}

export async function detectRegion(): Promise<string> {
  if (cachedRegion) return cachedRegion;
  if (!regionPromise) {
    regionPromise = (async () => {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 2000);
        const res = await fetch("/cdn-cgi/trace", { signal: controller.signal });
        clearTimeout(timeout);
        if (!res.ok) return "XX";
        const text = await res.text();
        const host = text.match(/^h=(.+)$/m)?.[1];
        if (host !== window.location.hostname) return "XX";
        const match = text.match(/^loc=([A-Z0-9]{2})$/m);
        return match ? match[1] : "XX";
      } catch {
        return "XX";
      }
    })();
    regionPromise.then((r) => {
      cachedRegion = r;
    });
  }
  return regionPromise;
}

export function regionRequiresConsent(region: string): boolean {
  // Em falha, desconhecido (XX) ou Tor (T1): tratar como região de consentimento.
  if (region === "XX" || region === "T1") return true;
  return CONSENT_REGIONS.has(region);
}

// Decide o estado inicial: retorna true se o banner deve ser exibido.
export async function resolveConsentState(): Promise<{
  showBanner: boolean;
  region: string;
}> {
  const region = await detectRegion();
  if (hasPrivacyOptOut()) {
    applyConsentToGtag(null);
    return { showBanner: false, region };
  }
  const existing = getConsentRecord();
  if (existing) {
    applyConsentToGtag(existing);
    return { showBanner: false, region };
  }
  if (regionRequiresConsent(region)) {
    return { showBanner: true, region };
  }
  grantConsentByDefault(region);
  return { showBanner: false, region };
}

// A medição pode enviar eventos? Falso até a região ser conhecida; em regiões
// de consentimento, somente após aceite explícito registrado.
export function isMeasurementAllowed(): boolean {
  if (hasPrivacyOptOut()) return false;
  const record = getConsentRecord();
  if (record) return record.choice === "accepted";
  if (!cachedRegion) return false;
  return !regionRequiresConsent(cachedRegion);
}

window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  visitRecord = null;
  const record = getConsentRecord();
  applyConsentToGtag(record);
  listeners.forEach((fn) => fn(record));
});
