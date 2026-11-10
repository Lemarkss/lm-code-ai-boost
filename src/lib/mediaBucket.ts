import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const MEDIA_BUCKET = "media";
export const MEDIA_PREFIX = "media:";
export const MEDIA_FILES = {
  logo: "Logo Lm code Png sem fundo.png",
  founder: "eu.jpeg",
} as const;

const cache = new Map<string, Promise<string>>();

/** Signed link to a file in the media bucket (readable by everyone via the public read rule). */
export const getMediaUrl = (name: string): Promise<string> => {
  if (!cache.has(name)) {
    cache.set(
      name,
      supabase.storage
        .from(MEDIA_BUCKET)
        .createSignedUrl(name, 60 * 60 * 24)
        .then(({ data }) => data?.signedUrl ?? ""),
    );
  }
  return cache.get(name)!;
};

export const useMediaUrl = (name: string, fallback = ""): string => {
  const [url, setUrl] = useState("");
  useEffect(() => {
    let alive = true;
    getMediaUrl(name).then((u) => alive && setUrl(u));
    return () => { alive = false; };
  }, [name]);
  return url || fallback;
};
