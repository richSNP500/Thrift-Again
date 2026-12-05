import Link from "next/link";
import Image from "next/image";
import { categoryNavigation } from "../lib/site";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M14 8.5V7.25c0-.7.47-1.25 1.17-1.25H17V2.75h-2.25A4.75 4.75 0 0 0 10 7.5V8.5H7.5V12H10v8h4v-8h2.55l.45-3.5H14Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current">
      <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M21 5.2c-.7.3-1.5.5-2.3.6a4 4 0 0 0-7 2.7v.9A11.3 11.3 0 0 1 3.5 4.8a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.8-.5 0 1.9 1.4 3.6 3.3 4-.6.2-1.2.2-1.8.1.6 1.7 2.2 2.9 4 2.9A8.1 8.1 0 0 1 3.5 18c-.3 0-.7 0-1-.1A11.4 11.4 0 0 0 8.7 19.8c7.4 0 11.5-6.2 11.5-11.5V7.8c.8-.6 1.4-1.3 2-2.1-.7.3-1.5.5-2.2.6Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.6 15.4V8.6l6.1 3.4-6.1 3.4Z" />
    </svg>
  );
}

function ShoppingBagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current">
      <path d="M6 8h12l1 13H5L6 8Z" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CopyrightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current">
      <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
      <path d="M15 8.8a5 5 0 1 0 0 6.4" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black py-12 text-center text-white md:py-16">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-12 px-6 md:grid-cols-3 md:gap-8 md:px-10">
        <div className="flex flex-col items-center">
          <Link href="/" aria-label="Thrift Again home">
            <Image
              src="/logo_navbar-dark.png"
              alt="Thrift Again"
              width={320}
              height={160}
              className="h-auto w-56 object-contain sm:w-64 md:w-72 lg:w-80 xl:w-96"
            />
          </Link>
        </div>

        <nav aria-labelledby="footer-categories" className="flex flex-col items-center">
          <h2
            id="footer-categories"
            className="mb-5 text-base font-semibold uppercase tracking-widest md:text-lg"
          >
            Categories
          </h2>
          <ul className="space-y-3 text-base text-gray-300 md:text-lg">
            {categoryNavigation.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-center">
          <Link
            href="/shop"
            className="mb-6 flex items-center gap-2 text-base font-semibold uppercase tracking-widest transition-opacity hover:opacity-70 md:text-lg"
          >
            <ShoppingBagIcon />
            Shop
          </Link>

          <div className="flex items-center gap-5">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-300 transition-colors hover:text-white">
              <FacebookIcon />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-300 transition-colors hover:text-white">
              <InstagramIcon />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-gray-300 transition-colors hover:text-white">
              <TwitterIcon />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-gray-300 transition-colors hover:text-white">
              <YouTubeIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl items-center justify-center gap-2 border-t border-white/10 px-6 pt-6 text-sm text-gray-400 md:text-base">
        <CopyrightIcon />
        <span>2026 Thrift Again. All rights reserved.</span>
      </div>
    </footer>
  );
}