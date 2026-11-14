import { useEffect, useState } from "react";
import logo from "@/assets/lm-code-logo-original.png.asset.json";
import founder from "@/assets/team/eu.jpeg.asset.json";
import gastro from "@/assets/portfolio/gastro-teck-media.mp4.asset.json";
import ironfeed from "@/assets/portfolio/ironfeed-media.mp4.asset.json";
import leaudiotec from "@/assets/portfolio/leaudiotec-media.mp4.asset.json";
import mindry from "@/assets/portfolio/mindry-media.mp4.asset.json";
import nuvzyra from "@/assets/portfolio/nuvzyra-media.mp4.asset.json";
import ouvile from "@/assets/portfolio/ouvile-ai-media.mp4.asset.json";
import ilumine from "@/assets/portfolio/ilumine-media.mp4.asset.json";
import lumina from "@/assets/portfolio/lumina-media.mp4.asset.json";
import visioneats from "@/assets/portfolio/visioneats-media.mp4.asset.json";
import advogadan from "@/assets/portfolio/advogadan-media.mp4.asset.json";
import agrogestor from "@/assets/portfolio/agrogestor-pro-media.mp4.asset.json";
import alfred from "@/assets/portfolio/alfred-finance-media.mp4.asset.json";
import essense from "@/assets/portfolio/essense-map-media.mp4.asset.json";
import exame from "@/assets/portfolio/exame-facil-ai-media.mp4.asset.json";
import lmsite from "@/assets/portfolio/lm-code-site-media.mp4.asset.json";

export const MEDIA_BUCKET = "media";
export const MEDIA_PREFIX = "media:";
export const MEDIA_FILES = {
  logo: "Logo Lm code Png sem fundo.png",
  founder: "eu.jpeg",
} as const;

/**
 * Files uploaded to the private media bucket, served from hosted copies so
 * visitors never need read access to the bucket itself.
 */
const HOSTED: Record<string, string> = {
  [MEDIA_FILES.logo]: logo.url,
  [MEDIA_FILES.founder]: founder.url,
  "Gastro teck Video.mp4": gastro.url,
  "IronFeed Video.mp4": ironfeed.url,
  "Leaudiotec Video.mp4": leaudiotec.url,
  "Mindry video.mp4": mindry.url,
  "Nuvzyra video.mp4": nuvzyra.url,
  "Ouvile AI Video.mp4": ouvile.url,
  "Site Ilumine Video.mp4": ilumine.url,
  "Site lumina Video.mp4": lumina.url,
  "VisionEats Video.mp4": visioneats.url,
  "Advogadan video.mp4": advogadan.url,
  "AgroGestor pro Video.mp4": agrogestor.url,
  "Alfred finance video.mp4": alfred.url,
  "Essense Map Video.mp4": essense.url,
  "Exame facil Ai Video.mp4": exame.url,
  "Video Lm Code Site.mp4": lmsite.url,
};

export const getMediaUrl = (name: string): Promise<string> =>
  Promise.resolve(HOSTED[name] ?? "");

export const useMediaUrl = (name: string, fallback = ""): string => {
  const [url, setUrl] = useState(HOSTED[name] ?? "");
  useEffect(() => {
    let alive = true;
    getMediaUrl(name).then((u) => alive && setUrl(u));
    return () => { alive = false; };
  }, [name]);
  return url || fallback;
};
