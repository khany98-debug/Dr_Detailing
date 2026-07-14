"use client";

import { type ComponentProps, useCallback, useEffect, useRef } from "react";

type AlwaysPlayingVideoProps = Omit<
  ComponentProps<"video">,
  "autoPlay" | "controls" | "loop" | "muted" | "playsInline" | "src"
> & {
  src: string;
};

export function AlwaysPlayingVideo({ src, ...props }: AlwaysPlayingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const ensurePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || document.visibilityState === "hidden") return;
    video.muted = true;
    video.defaultMuted = true;
    if (video.paused) void video.play().catch(() => undefined);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const resumeWhenVisible = () => {
      if (document.visibilityState === "visible") ensurePlayback();
    };

    ensurePlayback();
    video.addEventListener("canplay", ensurePlayback);
    video.addEventListener("pause", resumeWhenVisible);
    document.addEventListener("visibilitychange", resumeWhenVisible);
    window.addEventListener("pageshow", ensurePlayback);

    return () => {
      video.removeEventListener("canplay", ensurePlayback);
      video.removeEventListener("pause", resumeWhenVisible);
      document.removeEventListener("visibilitychange", resumeWhenVisible);
      window.removeEventListener("pageshow", ensurePlayback);
    };
  }, [ensurePlayback]);

  return (
    <video
      {...props}
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
