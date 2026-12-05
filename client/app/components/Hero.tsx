import Navbar from "./Navbar";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-150 overflow-hidden bg-black">

      {/* BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* NAVBAR */}
      <Navbar />

      {/* HERO CONTENT */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-6">

        <p className="text-xs md:text-sm tracking-[0.4em] uppercase mb-5">
          Sustainable Fashion. Timeless Style.
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          WEAR IT AGAIN.
        </h1>

        <p className="text-base md:text-lg max-w-xl mb-8">
          Discover unique vintage pieces and give pre-loved fashion
          a new life.
        </p>

        <Link
          href="/shop"
          className="
            px-10 py-4
            bg-white text-black
            text-xs font-semibold tracking-widest
            hover:bg-gray-200
            transition-all duration-300
          "
        >
          SHOP NOW
        </Link>

      </div>

    </section>
  );
}
