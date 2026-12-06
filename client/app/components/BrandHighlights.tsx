
"use client";

import { useRef, useState } from "react";
import {
  Truck,
  RefreshCw,
  Leaf,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Recycle,
  Heart,
} from "lucide-react";

const highlights = [
  {
    icon: Truck,
    number: "01",
    title: "Fast Delivery",
    description:
      "Your favorite thrift finds, delivered straight to your doorstep. Great style shouldn't have to wait.",
    label: "DELIVERED TO YOU",
  },
  {
    icon: RefreshCw,
    number: "02",
    title: "A Second Life",
    description:
      "Every pre-loved piece deserves another story. Discover unique finds and give fashion a second chance.",
    label: "PRE-LOVED FASHION",
  },
  {
    icon: Leaf,
    number: "03",
    title: "Sustainable Style",
    description:
      "Make more conscious fashion choices. Look good while giving clothing a longer life.",
    label: "SHOP CONSCIOUSLY",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Easy Shopping",
    description:
      "Browse, discover, and shop your favorite pieces with a simple and convenient experience.",
    label: "SHOP WITH EASE",
  },
  {
    icon: Recycle,
    number: "05",
    title: "Fashion Reimagined",
    description:
      "We believe great fashion doesn't need to be brand new. Give timeless pieces another opportunity.",
    label: "FASHION REDEFINED",
  },
  {
    icon: Heart,
    number: "06",
    title: "Made to Be Loved",
    description:
      "Find pieces that match your personality and make your wardrobe uniquely yours.",
    label: "FIND YOUR STYLE",
  },
];

export default function BrandHighlights() {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const ignoreClickUntil = useRef(0);

  const moveCarousel = (direction: -1 | 1) => {
    setActiveIndex(
      (currentIndex) =>
        (currentIndex + direction + highlights.length) % highlights.length,
    );
  };

  const scroll = (direction: "left" | "right") =>
    moveCarousel(direction === "right" ? 1 : -1);

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="w-full overflow-hidden bg-[#0b0b0c] py-20 text-white">

      {/* SECTION HEADER */}
      <div className="px-8 md:px-16 lg:px-24 mb-12 flex flex-col md:flex-row justify-between md:items-end gap-6">

        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Thrift Again
          </h2>
          <div className="mt-4 h-1 w-20 bg-white" aria-hidden="true" />
        </div>

      </div>

      {/* INFINITE 3D CARD CAROUSEL */}
      <div
        role="region"
        aria-label="Thrift Again highlights"
        className="relative flex h-107.5 w-full select-none items-center justify-center overflow-hidden [perspective:1200px] [touch-action:pan-y] md:h-[470px]"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            moveCarousel(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {highlights.map((item, index) => {
          const Icon = item.icon;
          const relativeIndex =
            (index - activeIndex + highlights.length) % highlights.length;
          const offset =
            relativeIndex > highlights.length / 2
              ? relativeIndex - highlights.length
              : relativeIndex;
          const distance = Math.abs(offset);
          const isActive = index === activeIndex;
          const scale = isActive
            ? 1.04
            : Math.max(0.66, 0.92 - (distance - 1) * 0.13);
          const rotation = Math.sign(offset) * Math.min(distance * 25, 60);

          return (
            <button
              key={item.number}
              type="button"
              onPointerDown={(event) => {
                dragStartX.current = event.clientX;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerUp={(event) => {
                if (dragStartX.current === null) return;

                const dragDistance = event.clientX - dragStartX.current;
                dragStartX.current = null;
                if (Math.abs(dragDistance) < 45) return;

                ignoreClickUntil.current = Date.now() + 250;
                moveCarousel(dragDistance < 0 ? 1 : -1);
              }}
              onPointerCancel={() => {
                dragStartX.current = null;
              }}
              onClick={() => {
                if (Date.now() < ignoreClickUntil.current) return;
                scrollToCard(index);
              }}
              aria-label={`${item.title}, ${index + 1} of ${highlights.length}`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={distance <= 1 ? 0 : -1}
              className={`highlight-card group absolute flex h-[350px] w-[280px] flex-col justify-between rounded-2xl border p-8 text-left transition-[transform,opacity,box-shadow] duration-500 ease-out md:h-[370px] md:w-[340px] ${
                isActive
                  ? "border-white/15 bg-[#171719] shadow-[0_30px_70px_rgba(0,0,0,0.65)]"
                  : "border-white/5 bg-[#202023]"
              }`}
              style={{
                transform: `translateX(${offset * 68}%) translateZ(-${distance * 100}px) rotateY(${-rotation}deg) scale(${scale})`,
                opacity: isActive ? 1 : Math.max(0.38, 0.8 - distance * 0.16),
                zIndex: highlights.length - distance,
              }}
            >

              {/* CARD TOP */}
              <div className="flex justify-between items-start">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#29292d] text-white transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <span className="text-xs tracking-widest text-gray-400">
                  {item.number} / 06
                </span>

              </div>

              {/* CARD CONTENT */}
              <div className="mt-12">

                <p className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-gray-400">
                  {item.label}
                </p>

                <h3 className="mb-4 text-2xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {item.description}
                </p>

              </div>

              {/* CARD BOTTOM */}
              <div className="mt-8 flex items-center justify-between">

                <div className="h-px flex-1 bg-gray-700 transition-colors duration-500 group-hover:bg-white" />

                <ArrowRight
                  size={19}
                  className="ml-4 text-gray-500 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white"
                />

              </div>

            </button>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          onClick={() => scroll("left")}
          aria-label="Previous highlight"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
        >
          <ArrowLeft size={17} />
        </button>

        <div className="flex items-center gap-2" role="group" aria-label="Choose highlight card">
          {highlights.map((item, index) => (
            <button
              key={item.number}
              type="button"
              onClick={() => scrollToCard(index)}
              aria-label={`Show ${item.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-8 bg-white"
                  : "w-2 bg-gray-600 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          aria-label="Next highlight"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-all duration-300 hover:scale-105 hover:bg-gray-200"
        >
          <ArrowRight size={17} />
        </button>
      </div>

    </section>
  );
}
