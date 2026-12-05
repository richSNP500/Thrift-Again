
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingCart, UserRound } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Shop", href: "/shop" },
    { name: "Topwear", href: "/topwear" },
    { name: "Pants", href: "/pants" },
    { name: "Footwear", href: "/footwear" },
    { name: "Accessories", href: "/accessories" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">

      <nav
        className={`
          pointer-events-auto mx-auto
          relative flex items-center justify-between
          h-16 px-6

          transition-all duration-700
          ease-[cubic-bezier(0.22,1,0.36,1)]

          ${
            scrolled
              ? "mt-4 w-[94%] max-w-6xl rounded-2xl bg-black backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
              : "mt-0 w-full rounded-none bg-white border-y border-gray-200 shadow-none"
          }
        `}
      >

        {/* LEFT: LOGO AND MENU */}
        <div className="flex items-center gap-4 shrink-0">

          <Link href="/" className="flex items-center">
            <Image
              src={scrolled ? "/logo_navbar-dark.png" : "/logo_navbar.png"}
              alt="Thrift Again Logo"
              width={85}
              height={45}
              priority
              className={`
                object-contain transition-all duration-700
                ${scrolled ? "" : ""}
              `}
            />
          </Link>

          <button
            aria-label="Open menu"
            className={`
              transition-colors duration-700 hover:opacity-50
              ${scrolled ? "text-white" : "text-black"}
            `}
          >
            <Menu size={25} strokeWidth={2.3} />
          </button>

        </div>

        {/* CENTER: NAVIGATION LINKS */}
        <div
          className={`
            hidden md:flex items-center justify-center
            gap-7 lg:gap-9
            absolute left-1/2 -translate-x-1/2
            whitespace-nowrap
            transition-colors duration-700
            ${scrolled ? "text-white" : "text-black"}
          `}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="
                text-xs font-medium
                hover:opacity-50
                transition-opacity duration-300
              "
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* RIGHT: CART AND ACCOUNT */}
        <div
          className={`
            flex items-center gap-5 shrink-0
            transition-colors duration-700
            ${scrolled ? "text-white" : "text-black"}
          `}
        >

          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="hover:opacity-50 transition-opacity"
          >
            <ShoppingCart size={19} strokeWidth={1.8} />
          </Link>

          <Link
            href="/account"
            aria-label="Account"
            className="hover:opacity-50 transition-opacity"
          >
            <UserRound size={19} strokeWidth={1.8} />
          </Link>

        </div>

      </nav>
    </header>
  );
}
