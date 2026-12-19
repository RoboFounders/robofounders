import { useEffect, useState } from "react";
import AccessibleLoopVideo from "@/components/shared/AccessibleLoopVideo";
import { media } from "@/content/media";

export default function HeroProductVideo({ label }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let idleTask;
    let timer;
    const loadVideo = () => {
      if (cancelled) return;
      const connection = navigator.connection;
      const conserveData = connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType);
      if (conserveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setReady(true);
    };
    // Let the initial page and poster finish before requesting the video.
    const scheduleVideo = () => {
      if (window.requestIdleCallback) {
        idleTask = window.requestIdleCallback(loadVideo, { timeout: 2000 });
      } else {
        timer = window.setTimeout(loadVideo, 0);
      }
    };
    if (document.readyState === "complete") scheduleVideo();
    else window.addEventListener("load", scheduleVideo, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleVideo);
      if (idleTask !== undefined) window.cancelIdleCallback(idleTask);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="hero-video-container roller-hero-video">
      {ready && !failed ? (
        <AccessibleLoopVideo
          src={media.rollerHeroVideo}
          poster={media.rollerHeroPoster}
          label={label}
          preload="none"
          startWhenVisible
          showToggle={false}
          onError={() => setFailed(true)}
        />
      ) : (
        <img src={media.rollerHeroPoster} alt={label} width="960" height="540" fetchPriority="high" decoding="async" />
      )}
    </div>
  );
}
