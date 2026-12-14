"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { IconButton } from "@/components/ui/IconButton";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
} from "@/components/icons";
import { cn } from "@/lib/cn";
import type { Deck, SlideLink } from "@/content/decks";

/** Window event that opens the viewer full screen (see CaseStudyButton). */
export const OPEN_CASE_STUDY = "open-case-study";

const SWIPE_DISTANCE = 40;
const CONTROLS_HIDE_DELAY = 2500;

const src = (slug: string, number: number, width: 1200 | 2400) =>
  `/decks/${slug}/${number}.${width}.webp`;

/**
 * Slide-at-a-time viewer for a pre-rendered deck. Swipe, tap, arrow keys or
 * the buttons move between slides; links from the original PDF sit on top of
 * the image. "Full screen" is a fixed overlay rather than the Fullscreen API,
 * which iPhone Safari does not offer for ordinary elements.
 */
export function SlideViewer({ deck, title }: { deck: Deck; title: string }) {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isPinched, setIsPinched] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const total = deck.slides.length;
  const slide = deck.slides[index];
  const atFirst = index === 0;
  const atLast = index === total - 1;

  const goTo = useCallback(
    (next: number) => setIndex(Math.max(0, Math.min(next, total - 1))),
    [total],
  );

  const showControls = useCallback(() => {
    setControlsVisible(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setControlsVisible(false), CONTROLS_HIDE_DELAY);
  }, []);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // Inline, the viewer shares the page: only take keys while it is in use.
      const root = rootRef.current;
      if (!isFullscreen && !root?.matches(":hover, :focus-within")) return;
      if (e.key === "ArrowLeft") goTo(index - 1);
      else if (e.key === "ArrowRight") goTo(index + 1);
      else if (e.key === "Home" && isFullscreen) goTo(0);
      else if (e.key === "End" && isFullscreen) goTo(total - 1);
      else if (e.key === "Escape" && isFullscreen) setIsFullscreen(false);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, index, isFullscreen, total]);

  useEffect(() => {
    const open = () => {
      setIsFullscreen(true);
      showControls();
    };
    window.addEventListener(OPEN_CASE_STUDY, open);
    return () => window.removeEventListener(OPEN_CASE_STUDY, open);
  }, [showControls]);

  useEffect(() => {
    if (!isFullscreen) return;
    document.body.style.overflow = "hidden";
    rootRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFullscreen]);

  // While pinch-zoomed, a one-finger drag must pan the page, not change slide.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () => setIsPinched(viewport.scale > 1.01);
    viewport.addEventListener("resize", update);
    return () => viewport.removeEventListener("resize", update);
  }, []);

  function toggleFullscreen() {
    setIsFullscreen((v) => !v);
    showControls();
  }

  function handlePointerDown(e: ReactPointerEvent) {
    swiped.current = false;
    // A second finger means a pinch, not a swipe.
    gesture.current = e.isPrimary && !isPinched ? { x: e.clientX, y: e.clientY } : null;
  }

  function handlePointerUp(e: ReactPointerEvent) {
    if (isFullscreen) showControls();
    const start = gesture.current;
    gesture.current = null;
    if (!start || e.pointerType === "mouse") return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy)) return;
    swiped.current = true;
    goTo(index + (dx < 0 ? 1 : -1));
  }

  // Tap or click: the left third goes back, the rest goes forward.
  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    if (swiped.current || isPinched) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    goTo(index + (e.clientX - left < width / 3 ? -1 : 1));
  }

  const overlayHidden = isFullscreen && !controlsVisible;
  const overlayButton = "size-11 bg-[rgb(0_0_0/0.55)] !text-[#fff] disabled:opacity-0";

  const counter = (
    <p
      className={cn("min-w-[96px] text-center text-sm tabular-nums", !isFullscreen && "text-caption")}
    >
      {index + 1} of {total}
    </p>
  );

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      role={isFullscreen ? "dialog" : "region"}
      aria-modal={isFullscreen || undefined}
      aria-label={`${title} slides`}
      onMouseMove={isFullscreen ? showControls : undefined}
      className={cn(
        "outline-none",
        isFullscreen ? "fixed inset-0 z-50 bg-[#000]" : "flex w-full flex-col items-center gap-3",
      )}
    >
      {/* The size container lets the slide fit both width and height. */}
      <div
        className={cn(
          isFullscreen
            ? "flex h-full w-full items-center justify-center [container-type:size]"
            : "w-full",
        )}
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (gesture.current = null)}
          onClick={handleClick}
          className={cn(
            "relative mx-auto cursor-pointer select-none overflow-hidden",
            !isFullscreen && "rounded-[8px] bg-card",
          )}
          style={{
            aspectRatio: deck.aspect,
            // Inline, also stay short enough to see a whole slide on a
            // landscape phone.
            width: isFullscreen
              ? `min(100cqw, ${100 * deck.aspect}cqh)`
              : `min(100%, calc((100dvh - 5rem) * ${deck.aspect}))`,
            touchAction: isPinched ? "auto" : "pan-y pinch-zoom",
          }}
        >
          {/* Neighbours are mounted but hidden so the next slide is ready. */}
          {[index - 1, index, index + 1].map((i) =>
            i < 0 || i >= total ? null : (
              // eslint-disable-next-line @next/next/no-img-element -- pre-sized static files
              <img
                key={i}
                src={src(deck.slug, i + 1, 1200)}
                srcSet={`${src(deck.slug, i + 1, 1200)} 1200w, ${src(deck.slug, i + 1, 2400)} 2400w`}
                sizes={isFullscreen ? "100vw" : "(max-width: 1200px) 100vw, 1164px"}
                alt=""
                loading="lazy"
                draggable={false}
                className={cn("absolute inset-0 h-full w-full", i !== index && "invisible")}
              />
            ),
          )}
          {slide.links.map((link, i) => (
            <LinkArea key={`${index}-${i}`} link={link} onJump={(n) => goTo(n - 1)} />
          ))}
        </div>
      </div>

      <div className="sr-only" aria-live="polite">
        Slide {index + 1} of {total}. {slide.text}
      </div>

      {isFullscreen ? (
        <div
          className={cn(
            "pointer-events-none absolute text-[#fff] transition-opacity duration-300",
            overlayHidden && "opacity-0 [&_*]:!pointer-events-none",
          )}
          style={{
            top: "max(12px, env(safe-area-inset-top))",
            right: "max(12px, env(safe-area-inset-right))",
            bottom: "max(12px, env(safe-area-inset-bottom))",
            left: "max(12px, env(safe-area-inset-left))",
          }}
        >
          <div className="pointer-events-auto absolute right-0 top-0">
            <IconButton
              aria-label="Exit full screen"
              onClick={toggleFullscreen}
              className={overlayButton}
            >
              <Minimize className="size-5" />
            </IconButton>
          </div>
          <div className="pointer-events-auto absolute left-0 top-1/2 -translate-y-1/2">
            <IconButton
              aria-label="Previous slide"
              disabled={atFirst}
              onClick={() => goTo(index - 1)}
              className={overlayButton}
            >
              <ChevronLeft className="size-6" />
            </IconButton>
          </div>
          <div className="pointer-events-auto absolute right-0 top-1/2 -translate-y-1/2">
            <IconButton
              aria-label="Next slide"
              disabled={atLast}
              onClick={() => goTo(index + 1)}
              className={overlayButton}
            >
              <ChevronRight className="size-6" />
            </IconButton>
          </div>
          <div className="absolute bottom-0 left-0 rounded-md bg-[rgb(0_0_0/0.55)] px-2 py-1">{counter}</div>
        </div>
      ) : (
        <div className="flex w-full items-center justify-center gap-1 sm:gap-3">
          <IconButton
            aria-label="First slide"
            variant={atFirst ? "disabled" : "secondary"}
            disabled={atFirst}
            onClick={() => goTo(0)}
            className="size-9"
          >
            <ChevronFirst className="size-4" />
          </IconButton>
          <IconButton
            aria-label="Previous slide"
            variant={atFirst ? "disabled" : "secondary"}
            disabled={atFirst}
            onClick={() => goTo(index - 1)}
            className="size-9"
          >
            <ChevronLeft className="size-5" />
          </IconButton>
          {counter}
          <IconButton
            aria-label="Next slide"
            variant={atLast ? "disabled" : "secondary"}
            disabled={atLast}
            onClick={() => goTo(index + 1)}
            className="size-9"
          >
            <ChevronRight className="size-5" />
          </IconButton>
          <IconButton
            aria-label="Last slide"
            variant={atLast ? "disabled" : "secondary"}
            disabled={atLast}
            onClick={() => goTo(total - 1)}
            className="size-9"
          >
            <ChevronLast className="size-4" />
          </IconButton>
          <IconButton aria-label="Enter full screen" onClick={toggleFullscreen} className="size-9">
            <Maximize className="size-4" />
          </IconButton>
        </div>
      )}

      {!isFullscreen && (
        <p className="text-sm text-caption sm:hidden landscape:hidden">
          Rotate your phone for larger slides.
        </p>
      )}
    </div>
  );
}

/** Invisible hit area over a link on the slide, padded out to a tappable size
 * because the underlying text is only a few pixels tall on a phone. */
function LinkArea({ link, onJump }: { link: SlideLink; onJump: (slide: number) => void }) {
  const [left, top, width, height] = link.box;
  const props = {
    className:
      "absolute block -translate-x-1/2 -translate-y-1/2 rounded-[4px] hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-focus",
    style: {
      left: `${left + width / 2}%`,
      top: `${top + height / 2}%`,
      width: `calc(${width}% + 12px)`,
      height: `calc(${height}% + 12px)`,
      minWidth: 28,
      minHeight: 28,
      color: "#808080",
    },
    // Keep the slide underneath from also treating this as "next slide".
    onPointerDown: (e: ReactPointerEvent) => e.stopPropagation(),
  };

  if (link.href) {
    return (
      <a
        {...props}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={link.label ?? link.href}
        title={link.href}
        onClick={(e) => e.stopPropagation()}
      />
    );
  }
  return (
    <button
      {...props}
      type="button"
      aria-label={link.label ?? `Go to slide ${link.slide}`}
      onClick={(e) => {
        e.stopPropagation();
        onJump(link.slide!);
      }}
    />
  );
}
