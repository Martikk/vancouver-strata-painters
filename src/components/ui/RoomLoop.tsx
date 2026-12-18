"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, X, Play, Pause, RotateCcw } from "lucide-react";

const finishes = [
  ["Sea glass", "#a6c6b8", [0.62, 0.83, 0.81]],
  ["Sandstone", "#e2c5a3", [1, 0.94, 0.87]],
  ["North Shore", "#98b2c9", [0.53, 0.74, 0.96]],
  ["Porcelain", "#faf8f4", [1.12, 1.15, 1.21]],
] as const;

const targets = ["Both walls", "Back wall", "Right wall", "Ceiling"];

// Wall outlines in the original 1536 × 1024 image. Exclude upholstery,
// mouldings and the window. The foliage needs a softer luminance mask.
const walls = [
  "M332 278L1226 272V621L1192 625H1140L1139 579Q1137 570 1086 560L1085 540Q1085 534 1054 534L1056 518L1010 527L969 519L968 530L940 537L781 534L774 538L765 534L639 535L631 540L612 537L611 528L585 533L552 524L518 533L474 529V536Q454 534 454 554Q424 557 411 573L402 576L397 625H378L377 588L332 584Z",
  "M1226 272L1536 82V718L1425 681Q1451 546 1427 551Q1380 557 1322 544Q1315 544 1309 560L1277 624L1268 627L1226 621Z",
  "M0 0H1536V82L1226 272L332 278L0 98Z",
];

function paint(image: HTMLImageElement, canvas: HTMLCanvasElement, colours: number[]) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || !image.naturalWidth) return;
  ctx.drawImage(image, 0, 0);
  walls.forEach((outline, side) => {
    if (colours[side] < 0) return;
    const gains = finishes[colours[side]][2];
    const [left, top, width, height] = [
      [332, 272, 894, 360], [1226, 80, 310, 640], [0, 0, 1536, 280],
    ][side];
    const pixels = ctx.getImageData(left, top, width, height);
    const data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      const x = left + (i / 4) % width;
      const y = top + Math.floor(i / 4 / width);
      const leaves = (x < 465 && y > 325) || (x > 754 && x < 971 && y > 500);
      const mask = leaves ? Math.max(0, Math.min(1, (data[i + 1] - 100) / 65)) : 1;
      for (let c = 0; c < 3; c++) {
        const value = data[i + c];
        // Roll off highlights on light paints to retain window shadows.
        const gain = gains[c] - 1;
        data[i + c] += mask * gain * (gain > 0 ? Math.min(value, (255 - value) * 3) : value);
      }
    }
    const layer = document.createElement("canvas");
    layer.width = width;
    layer.height = height;
    layer.getContext("2d")?.putImageData(pixels, 0, 0);
    ctx.save();
    ctx.clip(new Path2D(outline));
    ctx.drawImage(layer, left, top);
    ctx.restore();
  });
}

export default function RoomLoop() {
  const [colours, setColours] = useState([0, 2, 3]);
  const [filmEnabled, setFilmEnabled] = useState(false);
  const movie = useRef<HTMLVideoElement>(null);
  const [playingFrame, setPlayingFrame] = useState(false);
  const [mode, setMode] = useState<"play" | "pause" | "done">("play");
  const [visible, setVisible] = useState(false);
  const [target, setTarget] = useState(0);
  const [before, setBefore] = useState(false);
  const [ready, setReady] = useState(false);
  const [large, setLarge] = useState(false);
  const photo = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const previous = useRef<HTMLCanvasElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const selected = target === 0 && colours[0] !== colours[1] ? -1 : colours[Math.max(0, target - 1)];

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function respectMotion() {
      setFilmEnabled(!motion.matches);
      if (motion.matches) {
        setMode("done");
        setColours([0, 2, 3]);
        setTarget(0);
      }
    }
    respectMotion();
    motion.addEventListener("change", respectMotion);
    let onscreen = false;
    const sync = () => setVisible(onscreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onscreen = entry.intersectionRatio >= 0.35;
      sync();
    }, { threshold: [0, 0.35] });
    observer.observe(photo.current!);
    // Cached images can finish loading before React attaches onLoad.
    const image = photo.current!;
    if (image.complete && image.naturalWidth) image.decode().then(() => setReady(true), () => setReady(image.naturalWidth > 0));
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", respectMotion);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    const video = movie.current;
    if (!video || !visible || mode !== "play" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    video.muted = true;
    video.play().catch(() => {
      if (active) setMode("done");
    });
    return () => {
      active = false;
      video.pause();
    };
  }, [visible, mode, filmEnabled]);

  function playback() {
    if (mode === "play") return setMode("pause");
    if (mode === "done") {
      setBefore(false);
      if (movie.current) movie.current.currentTime = 0;
      setPlayingFrame(false);
      setColours([0, 2, 3]);
      setTarget(0);
    }
    setMode("play");
  }

  useEffect(() => {
    const image = photo.current;
    const current = canvas.current;
    const old = previous.current;
    if (!image || !current || !old || !image.naturalWidth) return;
    old.getContext("2d")?.drawImage(current, 0, 0);
    paint(image, current, colours);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      old.getAnimations().forEach(animation => animation.cancel());
      old.animate([{opacity: 1}, {opacity: 0}], {duration: 620, easing: "ease-out"});
    }
  }, [colours, ready]);

  useEffect(() => {
    if (!large) return;
    const dialog = panel.current!;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLarge(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    dialog.querySelector<HTMLButtonElement>('[aria-label="Close preview"]')?.focus({ preventScroll: true });
    const parent = dialog.closest("main")!;
    const hidden = Array.from(document.querySelectorAll<HTMLElement>("header, footer, .mobile-cta, main > :not(#top), #top .hero-copy"));
    hidden.forEach(node => node.inert = true);
    parent.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      hidden.forEach(node => node.inert = false);
      parent.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [large]);

  function selectSurface(i: number) {
    setMode("done");
    setTarget(i);
    setBefore(false);
  }

  function choose(index: number) {
    setMode("done");
    setBefore(false);
    setColours(old => old.map((colour, i) => (target === 0 && i < 2) || target === i + 1 ? index : colour));
  }

  return (
    <div ref={panel} className={large ? "studio expanded" : "studio"}
      role={large ? "dialog" : "group"} aria-label="Room colour preview" aria-modal={large || undefined}>
      <div className="studio-body">
        <div className="scene">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/living-room.webp" width="1536" height="1024" fetchPriority="high"
            ref={photo} onLoad={() => setReady(true)}
            alt="Living room visualization with an oak floor, a linen sofa and mountain views" />
          <div className="paint-reveal">
          <div className="coats" style={{ opacity: before ? 0 : 1 }} aria-hidden="true">
            <canvas width="1536" height="1024" ref={canvas} />
            <canvas width="1536" height="1024" ref={previous} />
          </div>
          </div>
          {filmEnabled && <video ref={movie} className="roller-film" muted playsInline preload="none"
            aria-label="3D demonstration of roller painting the ceiling and two walls"
            style={{ opacity: mode !== "done" && playingFrame ? 1 : 0 }}
            onPlaying={() => setPlayingFrame(true)} onEnded={() => setMode("done")}
            onError={() => setMode("done")} src="/video/roller-room.mp4" />}
          <div className="studio-controls">
            <button type="button" className="scene-action left-3" aria-pressed={mode === "done" ? before : undefined}
              onClick={() => { setMode("done"); setBefore(mode === "done" && !before); }}>{mode !== "done" ? "Try colours" : before ? "Show after" : "Show before"}</button>
            <button type="button" aria-label={large ? "Close preview" : "Enlarge room"}
              className="scene-action right-3" onClick={() => setLarge(!large)}>
              {large ? <X size={18}/> : <Maximize2 size={18}/>}
            </button>
            <button type="button" className="scene-action playback" onClick={playback}
              aria-label={mode === "play" ? "Pause preview" : mode === "pause" ? "Resume preview" : "Replay preview"}>
              {mode === "play" ? <Pause size={16}/> : mode === "pause" ? <Play size={16}/> : <RotateCcw size={16}/>}
            </button>
            {mode === "done" && [1, 2, 3].map(i => (
              <button key={i} type="button" className="wall-pin" style={{left: i === 2 ? "90%" : "51%", top: i === 3 ? "15%" : "39%"}}
                aria-label={"Select " + targets[i].toLowerCase()} aria-pressed={target === i}
                onClick={() => selectSurface(target === i ? 0 : i)} />
            ))}
          </div>
        </div>
        <div className="studio-controls">
          <div className="wall-tabs">
            {targets.map((name, i) => <button type="button" key={name} aria-pressed={target === i}
              onClick={() => selectSurface(i)}>{name}</button>)}
          </div>
          <fieldset className="swatches">
            <legend className="sr-only">Try a colour on {targets[target].toLowerCase()}</legend>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-small text-muted">{before ? "Before" : "Try a colour"}</p>
                <strong aria-live="polite">{before ? "Original" : selected < 0 && (target !== 0 || colours[0] === colours[1]) ? "Original" : finishes[selected]?.[0] ?? "Two tones"}</strong>
              </div>
              <div className="flex">
                {finishes.map(([name, colour], i) => (
                  <button type="button" className="finish-chip" key={name} aria-label={name}
                    aria-pressed={!before && selected === i} onClick={() => choose(i)}>
                    <span style={{ backgroundColor: colour }} />
                  </button>
                ))}
              </div>
            </div>
          </fieldset>
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-white/80">Room visualisation · Check colours with a real paint sample.</p>
    </div>
  );
}
