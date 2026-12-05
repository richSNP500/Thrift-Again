
"use client";

import { useEffect, useRef, useState } from "react";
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
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let frame = 0;

    const updateCarouselState = () => {
      const cards = Array.from(
        carousel.querySelectorAll<HTMLElement>(".highlight-card"),
      );
      if (!cards.length) return;

      const carouselCenter =
        carousel.scrollLeft + carousel.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const cardCenter =
          card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - carouselCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
      setCanScrollLeft(carousel.scrollLeft > 8);
      setCanScrollRight(
        carousel.scrollLeft <
          carousel.scrollWidth - carousel.clientWidth - 8,
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateCarouselState);
    };

    updateCarouselState();
    carousel.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateCarouselState);

    return () => {
      cancelAnimationFrame(frame);
      carousel.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateCarouselState);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const container = carouselRef.current;
    if (!container) return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".highlight-card"),
    );
    const nextIndex = Math.max(
      0,
      Math.min(
        cards.length - 1,
        activeIndex + (direction === "right" ? 1 : -1),
      ),
    );
    const nextCard = cards[nextIndex];
    if (!nextCard) return;

    container.scrollTo({
      left:
        nextCard.offsetLeft -
        (container.clientWidth - nextCard.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  const scrollToCard = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".highlight-card"),
    );
    const nextCard = cards[index];
    if (!nextCard) return;

    container.scrollTo({
      left:
        nextCard.offsetLeft -
        (container.clientWidth - nextCard.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-white text-black py-20 overflow-hidden">

      {/* SECTION HEADER */}
      <div className="px-8 md:px-16 lg:px-24 mb-12 flex flex-col md:flex-row justify-between md:items-end gap-6">

        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-gray-400 uppercase mb-4">
            The Thrift Again Experience
          </p>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight uppercase">
            More Than Just
            <br />
            Secondhand.
          </h2>

          <p className="text-gray-500 text-sm mt-4 max-w-md leading-6">
            Discover what makes shopping with Thrift Again
            a different kind of fashion experience.
          </p>
        </div>

        {/* NAVIGATION BUTTONS */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            disabled={!canScrollLeft}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 transition-all duration-300 hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-gray-300 disabled:hover:bg-transparent disabled:hover:text-black"
          >
            <ArrowLeft size={19} />
          </button>

          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            disabled={!canScrollRight}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition-all duration-300 hover:scale-105 hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100 disabled:hover:bg-black"
          >
            <ArrowRight size={19} />
          </button>

        </div>
      </div>

      {/* CARD CAROUSEL */}
      <div
        ref={carouselRef}
        className="flex gap-4 overflow-x-auto overflow-y-visible px-[calc((100%-280px)/2)] py-10 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] md:gap-6 md:px-[calc((100%-340px)/2)] [&::-webkit-scrollbar]:hidden"
      >

        {highlights.map((item, index) => {
          const Icon = item.icon;
          const distance = Math.abs(index - activeIndex);

          return (
            <div
              key={item.number}
              onClick={() => scrollToCard(index)}
              className={`highlight-card group relative flex min-h-[350px] w-[280px] shrink-0 snap-center flex-col justify-between rounded-2xl border p-8 transition-all duration-500 ease-out md:w-[340px] ${
                index === activeIndex
                  ? "z-10 -translate-y-3 scale-[1.04] border-gray-200 bg-white shadow-[0_30px_70px_rgba(0,0,0,0.16)]"
                  : `border-transparent bg-[#f5f5f5] ${
                      distance === 1
                        ? "scale-[0.96] opacity-75"
                        : "scale-[0.92] opacity-45"
                    }`
              }`}
            >

              {/* CARD TOP */}
              <div className="flex justify-between items-start">

                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <span className="text-xs text-gray-400 tracking-widest">
                  {item.number} / 06
                </span>

              </div>

              {/* CARD CONTENT */}
              <div className="mt-12">

                <p className="text-[10px] font-semibold tracking-[0.25em] text-gray-400 mb-3">
                  {item.label}
                </p>

                <h3 className="text-2xl font-bold tracking-tight mb-4 group-hover:translate-x-1 transition-transform duration-300">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 leading-7">
                  {item.description}
                </p>

              </div>

              {/* CARD BOTTOM */}
              <div className="mt-8 flex items-center justify-between">

                <div className="h-[1px] bg-gray-300 flex-1 group-hover:bg-black transition-colors duration-500" />

                <ArrowRight
                  size={19}
                  className="ml-4 text-gray-400 group-hover:text-black group-hover:translate-x-2 transition-all duration-300"
                />

              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-2 flex justify-center gap-2" aria-label="Choose highlight card">
        {highlights.map((item, index) => (
          <button
            key={item.number}
            type="button"
            onClick={() => scrollToCard(index)}
            aria-label={`Show ${item.title}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-8 bg-black"
                : "w-2 bg-gray-300 hover:bg-gray-500"
            }`}
          />
        ))}
      </div>

      {/* BOTTOM BRAND MESSAGE */}
      <div className="px-8 md:px-16 lg:px-24 mt-12 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">

        <p className="text-xs text-gray-400 tracking-widest uppercase">
          Good Style. Second Chances.
        </p>

        <p className="text-xs text-gray-400">
          DISCOVER. REUSE. REPEAT.
        </p>

      </div>

    </section>
  );
}
