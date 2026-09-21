import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Housewarming Party Caterers Bangalore | Griha Pravesh Packages - TVH",
  description:
    "Celebrate your new home with Bangalore's top housewarming party caterers. Savor traditional and contemporary gourmet buffets, live food counters, and complete post-event cleanup crew.",
  keywords: [
    "housewarming party caterers bangalore",
    "griha pravesh catering bangalore",
    "housewarming food packages bangalore",
    "housewarming party organizers bangalore",
    "small gathering catering for new home bangalore",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/catering/housewarming-party-bangalore",
  },
  openGraph: {
    title: "Housewarming Party Caterers Bangalore | The Vibe House",
    description:
      "Turnkey Griha Pravesh and housewarming party catering in Bangalore. Hot buffet setups, live counters, and zero post-party cleaning hassle.",
    url: "https://thevibehouse.in/catering/housewarming-party-bangalore",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/gallery/gdrive_event_7.jpg", width: 1200, height: 630 }],
  },
};

export default function HousewarmingCateringPage() {
  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      "Hi TVH! I am planning a Housewarming / Griha Pravesh party in Bangalore. Could you share catering and decor packages?"
    );

  return (
    <>
      <main className="min-h-screen bg-transparent pt-32 sm:pt-36 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <nav className="text-xs sm:text-sm text-white/50 mb-8 flex items-center gap-2">
            <Link href="/" className="hover:text-brand-perk transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/catering/small-gatherings-bangalore" className="hover:text-brand-perk transition-colors text-white/70">
              Catering
            </Link>
            <span>/</span>
            <span className="text-brand-perk font-semibold">Housewarming Party Caterers</span>
          </nav>

          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>🏡</span> Celebrate Your New Beginning
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              Housewarming Party Caterers in{" "}
              <span className="text-brand-perk">Bangalore</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              Moving into a new apartment or villa in Sarjapur, Whitefield, or Indiranagar? Host family and friends with hot traditional buffets, live food counters, and zero cleaning stress.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Book Housewarming on WhatsApp</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/catering/small-gatherings-bangalore"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                View Small Gathering Packages
              </Link>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Sacred & Traditional Buffets</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Satvik, South Indian, or North Indian festive menus prepared with ghee, fresh seasonal produce, and authentic recipes.
              </p>
            </div>
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Festive Welcome Decor</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Easel welcome boards, traditional floral arches, fairy lighting, and elegant dining table drapery.
              </p>
            </div>
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Spotless Post-Party Clean</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Protect your new home's flooring and walls! Our crew manages waste disposal, wipes dining areas, and leaves everything spotless.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
