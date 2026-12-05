
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import Footer from "./components/Footer";
import BrandHighlights from "./components/BrandHighlights";
export default function Home() {
  return (
    <main className="min-h-screen">
      {/* HERO SECTION */}
      <Hero />

      {/* FEATURED SECTION */}
      <Featured />

      {/* BRAND HIGHLIGHTS SECTION */}
      <BrandHighlights />
      {/* FOOTER */}
      <Footer />
    </main>
  );
}

