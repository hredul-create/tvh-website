import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Luxury Party Planners in Bangalore | Villa & HNI Private Events - TVH",
  description:
    "Bespoke luxury party planners in Bangalore catering to HNIs, villa owners, and executive gatherings in Sadashivnagar, Lavelle Road, and Whitefield. Curated dining, high-end decor, and white-glove service.",
  keywords: [
    "luxury party planners in bangalore",
    "boutique event planner near me bangalore",
    "luxury home events bangalore",
    "villa party organizers bangalore",
    "hni party organizers bangalore",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/luxury-home-events-bangalore",
  },
  openGraph: {
    title: "Luxury Party Planners in Bangalore | The Vibe House",
    description:
      "Curated luxury home and villa events in Sadashivnagar, Lavelle Road & Whitefield. Bespoke dining, high-end decor & white-glove hospitality.",
    url: "https://thevibehouse.in/luxury-home-events-bangalore",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/gallery/chat_stage_one.jpg", width: 1200, height: 630 }],
  },
};

export default function LuxuryHomeEventsPage() {
  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      "Hi TVH! I am looking for Luxury Party Planning for a private event in Bangalore. Could we connect with a senior curator?"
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
            <span className="text-brand-perk font-semibold">
              Luxury Party Planners Bangalore
            </span>
          </nav>

          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>💎</span> White-Glove Private Celebrations
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              Luxury Party Planners in{" "}
              <span className="text-brand-perk">Bangalore</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              Designed for luxury villas, penthouses, and private estates in Sadashivnagar, Lavelle Road, and Whitefield. We deliver discreet, sophisticated, and impeccably managed private experiences.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Consult Senior Curator on WhatsApp</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/house-party-planner-bangalore"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                Explore All Party Services
              </Link>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Bespoke Dining</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Multi-course sit-down dinners or artisanal tasting menus crafted by master culinary artists using hand-selected ingredients.
              </p>
            </div>
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Architectural Decor</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Refined floral installations, custom canopy lighting, minimal luxury aesthetics, and seamless venue transformation.
              </p>
            </div>
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Discreet White-Glove Staff</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Professional hospitality managers and post-event restoration crew ensuring your private residence remains immaculate.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
