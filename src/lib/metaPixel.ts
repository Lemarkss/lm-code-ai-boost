import { isMeasurementAllowed, onConsentChange, resolveConsentState } from "./adsConsent";

export const META_PIXEL_ID = "1155820266796256";

type PixelFunction = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: PixelFunction;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: PixelFunction;
    _fbq?: PixelFunction;
  }
}

let initialized = false;
let pageViewSent = false;

export function syncMetaPixel(): void {
  if (!isMeasurementAllowed()) {
    window.fbq?.("consent", "revoke");
    return;
  }

  if (!window.fbq) {
    const pixel: PixelFunction = Object.assign(
      (...args: unknown[]) => {
        if (pixel.callMethod) pixel.callMethod.apply(pixel, args);
        else pixel.queue.push(args);
      },
      { queue: [] as unknown[][], loaded: true, version: "2.0" },
    );
    pixel.push = pixel;
    window.fbq = pixel;
    window._fbq = pixel;
  }

  window.fbq("consent", "grant");
  if (!initialized) {
    window.fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
    initialized = true;
  }
  if (!pageViewSent) {
    window.fbq("track", "PageView");
    pageViewSent = true;
  }
  if (!document.querySelector('script[src="https://connect.facebook.net/en_US/fbevents.js"]')) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
}

onConsentChange(syncMetaPixel);
void resolveConsentState().then(syncMetaPixel);