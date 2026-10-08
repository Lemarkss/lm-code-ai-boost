import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { videoFallbacks } from "@/lib/portfolioVideoSources";

type PortfolioVideoProps = {
  src: string;
  poster?: string;
  title: string;
};

const PortfolioVideo = ({ src, poster, title }: PortfolioVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
      setError(false);
    } catch {
      setError(true);
    }
  };

  return (
    <div className="relative aspect-video w-full bg-background overflow-hidden">
      <video
        ref={videoRef}
        poster={poster || undefined}
        aria-label={`Demonstração de ${title}`}
        className="w-full h-full object-contain"
        playsInline
        preload="none"
        onPlay={() => {
          setPlaying(true);
          document.querySelectorAll("#portfolio video").forEach((other) => {
            if (other instanceof HTMLVideoElement && other !== videoRef.current) other.pause();
          });
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setError(true)}
      >
        <source src={src || undefined} type={/\.mp4($|\?)/i.test(src) ? "video/mp4" : undefined} />
        {videoFallbacks[src] && <source src={videoFallbacks[src]} type="video/webm" />}
      </video>
      <Button
        type="button"
        size="icon"
        variant="default"
        className={`absolute z-10 rounded-full shadow-lg ${playing ? "bottom-3 left-3" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"}`}
        aria-label={`${playing ? "Pausar" : "Reproduzir"} ${title}`}
        title={playing ? "Pausar" : "Reproduzir"}
        onClick={(event) => {
          event.stopPropagation();
          void togglePlayback();
        }}
      >
        {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </Button>
      {error && (
        <p role="alert" className="absolute bottom-0 inset-x-0 bg-background/90 p-2 text-center text-xs text-foreground">
          Não foi possível reproduzir o vídeo. Tente novamente.
        </p>
      )}
    </div>
  );
};

export default PortfolioVideo;