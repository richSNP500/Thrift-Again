"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingCart, UserRound, X } from "lucide-react";
import { categoryNavigation, primaryNavigation } from "../lib/site";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{
    pointerId: number;
    pointerX: number;
    pointerY: number;
    offsetX: number;
    offsetY: number;
    baseLeft: number;
    baseTop: number;
    width: number;
    height: number;
  } | null>(null);

  return (
    <header className="pointer-events-none fixed left-0 top-4 z-50 w-full">

      <nav
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
        className={`
          pointer-events-auto relative mx-auto flex w-[94%] max-w-6xl flex-col
          overflow-hidden rounded-2xl border border-white/10 bg-black/90
          shadow-[0_10px_40px_rgba(0,0,0,0.3)]
          ${menuOpen ? "h-90" : "h-16"}
          md:h-16
          ${isDragging ? "cursor-grabbing" : "cursor-grab"}
          transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        `}
        onPointerDown={(event) => {
          if (
            event.button !== 0 ||
            (event.target instanceof Element &&
              event.target.closest("a, button"))
          ) {
            return;
          }

          const bounds = event.currentTarget.getBoundingClientRect();
          dragStart.current = {
            pointerId: event.pointerId,
            pointerX: event.clientX,
            pointerY: event.clientY,
            offsetX: position.x,
            offsetY: position.y,
            baseLeft: bounds.left - position.x,
            baseTop: bounds.top - position.y,
            width: bounds.width,
            height: Math.max(bounds.height, 360),
          };
          event.currentTarget.setPointerCapture(event.pointerId);
          setIsDragging(true);
        }}
        onPointerMove={(event) => {
          const drag = dragStart.current;
          if (!drag || drag.pointerId !== event.pointerId) return;

          const minX = -drag.baseLeft;
          const maxX = Math.max(
            minX,
            window.innerWidth - drag.baseLeft - drag.width,
          );
          const minY = -drag.baseTop;
          const maxY = Math.max(
            minY,
            window.innerHeight - drag.baseTop - drag.height,
          );

          setPosition({
            x: Math.min(
              maxX,
              Math.max(
                minX,
                drag.offsetX + event.clientX - drag.pointerX,
              ),
            ),
            y: Math.min(
              maxY,
              Math.max(
                minY,
                drag.offsetY + event.clientY - drag.pointerY,
              ),
            ),
          });
        }}
        onPointerUp={(event) => {
          if (dragStart.current?.pointerId !== event.pointerId) return;
          dragStart.current = null;
          setIsDragging(false);
        }}
        onPointerCancel={() => {
          dragStart.current = null;
          setIsDragging(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setMenuOpen(false);
        }}
      >
        <div className="relative flex h-16 w-full flex-none items-center justify-between px-6">
          {/* LEFT: LOGO */}
          <div className="flex shrink-0 items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo_navbar-dark.png"
                alt="Thrift Again Logo"
                width={85}
                height={45}
                priority
                className="object-contain"
              />
            </Link>
          </div>

          {/* CENTER: NAVIGATION LINKS */}
          <div
            className={`
              absolute left-1/2 hidden -translate-x-1/2 items-center justify-center
              gap-7 whitespace-nowrap transition-colors duration-700 md:flex lg:gap-9
              text-white
            `}
          >
            {primaryNavigation.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-medium transition-opacity duration-300 hover:opacity-50"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* RIGHT: CART, ACCOUNT, AND MENU */}
          <div
            className={`
              flex h-16 shrink-0 items-center gap-5
              text-white
            `}
          >
            {menuOpen ? (
              <button
                type="button"
                aria-label="Close categories menu"
                aria-controls="mobile-category-menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center transition-opacity hover:opacity-60 md:hidden"
              >
                <X size={23} />
              </button>
            ) : (
              <>
                <Link
                  href="/cart"
                  aria-label="Shopping cart"
                  className="transition-opacity hover:opacity-50"
                >
                  <ShoppingCart size={19} strokeWidth={1.8} />
                </Link>

                <Link
                  href="/account"
                  aria-label="Account"
                  className="transition-opacity hover:opacity-50"
                >
                  <UserRound size={19} strokeWidth={1.8} />
                </Link>

                <button
                  type="button"
                  aria-label="Open categories menu"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-category-menu"
                  onClick={() => setMenuOpen(true)}
                  className="inline-flex items-center justify-center transition-opacity hover:opacity-60 md:hidden"
                >
                  <Menu size={23} />
                </button>
              </>
            )}
          </div>
        </div>

        <div
          id="mobile-category-menu"
          aria-hidden={!menuOpen}
          className={`flex w-full flex-1 flex-col items-center justify-center gap-2 overflow-hidden text-center transition-[max-height,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
            menuOpen
              ? "max-h-72 translate-y-0 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          {categoryNavigation.map((category) => (
            <Link
              key={category.label}
              href={category.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="w-52 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-medium text-black transition-[border-color,background-color,box-shadow] duration-200 hover:border-gray-400 hover:bg-white hover:shadow-sm"
            >
              {category.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
