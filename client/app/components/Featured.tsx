
"use client";

import { useEffect, useRef } from "react";

export default function Featured() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const originals = Array.from(track.children) as HTMLElement[];

    // Duplicate cards for infinite scrolling
    originals.forEach((card) => {
      const clone = card.cloneNode(true) as HTMLElement;
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });

    let position = 0;
    let animationId = 0;
    let previousTime = 0;
    let setWidth = 0;
    let activePointer: number | null = null;
    let latestPointerX = 0;
    let dragStartX = 0;
    let dragStartPosition = 0;
    let isPaused = false;
    let dragEnabled = false;
    let didDrag = false;
    let holdTimer: number | undefined;
    let wheelResumeTimer: number | undefined;
    let suppressClickTimer: number | undefined;

    const SPEED = 40;
    const DRAG_HOLD_DELAY = 200;
    const WHEEL_RESUME_DELAY = 700;
    const updateTransform = () => {
      track.style.transform = `translate3d(-${position}px, 0, 0)`;
    };

    const applyDrag = () => {
      const distance = dragStartX - latestPointerX;
      if (Math.abs(distance) >= 5) didDrag = true;
      if (!didDrag) return;

      position = dragStartPosition + distance;
      if (setWidth > 0) position = ((position % setWidth) + setWidth) % setWidth;
      updateTransform();
    };

    // Calculate width of original cards
    const measure = () => {
      const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
      setWidth = originals.reduce(
        (total, card) =>
          total + card.getBoundingClientRect().width,
        0
      ) + gap * originals.length;
      if (setWidth > 0) position %= setWidth;
      updateTransform();
    };

    // Infinite scrolling animation
    const animate = (time: number) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      if (!isPaused) {
        position += SPEED * delta;
        if (setWidth > 0) position %= setWidth;
      }

      updateTransform();

      animationId = requestAnimationFrame(animate);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) {
        return;
      }

      activePointer = event.pointerId;
      latestPointerX = event.clientX;
      dragStartX = event.clientX;
      dragStartPosition = position;
      isPaused = true;
      dragEnabled = false;
      didDrag = false;
      if (wheelResumeTimer !== undefined) {
        window.clearTimeout(wheelResumeTimer);
        wheelResumeTimer = undefined;
      }

      holdTimer = window.setTimeout(() => {
        if (activePointer !== event.pointerId) return;

        dragEnabled = true;
        applyDrag();
        holdTimer = undefined;
      }, DRAG_HOLD_DELAY);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== activePointer) return;

      latestPointerX = event.clientX;
      if (dragEnabled) applyDrag();
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerId !== activePointer) return;

      if (holdTimer !== undefined) {
        window.clearTimeout(holdTimer);
        holdTimer = undefined;
      }
      activePointer = null;
      isPaused = false;
      dragEnabled = false;
      previousTime = 0;

      if (didDrag) {
        suppressClickTimer = window.setTimeout(() => {
          didDrag = false;
          suppressClickTimer = undefined;
        }, 0);
      }
    };

    const onWheel = (event: WheelEvent) => {
      const rawDelta = event.deltaX || (event.shiftKey ? event.deltaY : 0);
      if (!rawDelta || setWidth <= 0) return;

      const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? rawDelta * 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? rawDelta * viewport.clientWidth
          : rawDelta;

      event.preventDefault();
      position = ((position + delta) % setWidth + setWidth) % setWidth;
      updateTransform();
      isPaused = true;

      if (wheelResumeTimer !== undefined) {
        window.clearTimeout(wheelResumeTimer);
      }
      wheelResumeTimer = window.setTimeout(() => {
        isPaused = false;
        previousTime = 0;
        wheelResumeTimer = undefined;
      }, WHEEL_RESUME_DELAY);
    };

    const onDragStart = (event: DragEvent) => {
      event.preventDefault();
    };

    const onClickCapture = (event: MouseEvent) => {
      if (!didDrag) return;

      event.preventDefault();
      event.stopPropagation();
      didDrag = false;
      if (suppressClickTimer !== undefined) {
        window.clearTimeout(suppressClickTimer);
        suppressClickTimer = undefined;
      }
    };

    measure();

    window.addEventListener("resize", measure);
    viewport.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("dragstart", onDragStart);
    viewport.addEventListener("click", onClickCapture, true);

    animationId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", measure);
      viewport.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("dragstart", onDragStart);
      viewport.removeEventListener("click", onClickCapture, true);
      if (holdTimer !== undefined) {
        window.clearTimeout(holdTimer);
      }
      if (suppressClickTimer !== undefined) {
        window.clearTimeout(suppressClickTimer);
      }
      if (wheelResumeTimer !== undefined) {
        window.clearTimeout(wheelResumeTimer);
      }

      while (track.children.length > originals.length) {
        track.removeChild(track.lastChild!);
      }

      track.style.transform = "";
    };
  }, []);

  return (
    <section className="w-full overflow-hidden bg-[#0b0b0c] py-10 text-white">

      {/* HEADING */}
      <h2 className="mb-8 text-center text-3xl font-semibold text-white">
        Featured
      </h2>

      {/* SCROLLING CONTAINER */}
      <div
        ref={viewportRef}
        className="w-full cursor-grab select-none overflow-hidden active:cursor-grabbing touch-pan-y"
      >
        <div
          ref={trackRef}
          className="flex w-max gap-4"
        >

          {/* TOPWEAR */}
          <a
            href="#topwear"
            className="group relative flex h-52 w-80 shrink-0 items-center justify-center overflow-hidden bg-[#252528]"
          >
            <img
              src="/feat_topwear.jpeg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-black/45 transition-colors duration-300 group-hover:bg-black/35" />

            <h3 className="relative z-10 text-center text-2xl font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transition-transform duration-300 group-hover:scale-110">
              Topwear
            </h3>
          </a>

          {/* BOTTOMWEAR */}
          <a
            href="#bottomwear"
            className="group relative flex h-52 w-80 shrink-0 items-center justify-center overflow-hidden bg-[#252528]"
          >
            <img
              src="/feat_bottomwear.jpeg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-black/45 transition-colors duration-300 group-hover:bg-black/35" />

            <h3 className="relative z-10 text-center text-2xl font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transition-transform duration-300 group-hover:scale-110">
              Bottomwear
            </h3>
          </a>

          {/* ACCESSORIES */}
          <a
            href="#accessories"
            className="group relative flex h-52 w-80 shrink-0 items-center justify-center overflow-hidden bg-[#252528]"
          >
            <img
              src="/feat_accessories.jpeg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-black/45 transition-colors duration-300 group-hover:bg-black/35" />

            <h3 className="relative z-10 text-center text-2xl font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transition-transform duration-300 group-hover:scale-110">
              Accessories
            </h3>
          </a>

          {/* FOOTWEAR */}
          <a
            href="#footwear"
            className="group relative flex h-52 w-80 shrink-0 items-center justify-center overflow-hidden bg-[#252528]"
          >
            <img
              src="/feat_footwear.jpeg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-black/45 transition-colors duration-300 group-hover:bg-black/35" />

            <h3 className="relative z-10 text-center text-2xl font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transition-transform duration-300 group-hover:scale-110">
              Footwear
            </h3>
          </a>

        </div>
      </div>

    </section>
  );
}
