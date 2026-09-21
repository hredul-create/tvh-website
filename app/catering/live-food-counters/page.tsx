import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Live Food & Chaat Counters for Home Events Bangalore | The Vibe House",
  description:
    "Interactive live food counters for house parties and private events in Bangalore. Street-style chaat, artisanal pasta stations, sizzling grills, and dessert counters.",
  keywords: [
    "live food counters for home event bangalore",
    "live chaat counter for home party bangalore",
    "live pasta counter bangalore",
    "party food counters bangalore",
    "interactive food stations house party",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/catering/live-food-counters",
  },
  openGraph: {
    title: "Live Food & Chaat Counters for Home Events Bangalore | TVH",
    description:
      "Interactive live food counters for home parties across Bangalore. Sizzling chaat, gourmet pastas, and dessert stations.",
    url: "https://thevibehouse.in/catering/live-food-counters",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/gallery/gdrive_event_8.jpg", width: 1200, height: 630 }],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Live Food Counters for Home Events",
      provider: {
        "@type": "LocalBusiness",
        name: "The Vibe House",
        telephone: "+91-761-952-3041",
        url: "https://thevibehouse.in",
      },
      areaServed: { "@type": "City", name: "Bengaluru" },
      description:
        "Interactive live culinary stations for private events including live chaat counters, artisanal pasta stations, and handcrafted dessert stations.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://thevibehouse.in" },
        { "@type": "ListItem", position: 2, name: "Catering", item: "https://thevibehouse.in/catering/small-gatherings-bangalore" },
        { "@type": "ListItem", position: 3, name: "Live Food Counters", item: "https://thevibehouse.in/catering/live-food-counters" },
      ],
    },
  ],
};

export default function LiveFoodCountersPage() {
  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      "Hi TVH! I want to set up Live Food Counters for a home event in Bangalore. Could you share menu options and counter pricing?"
    );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <main className="min-h-screen bg-transparent pt-32 sm:pt-36 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Breadcrumbs */}
          <nav className="text-xs sm:text-sm text-white/50 mb-8 flex items-center gap-2">
            <Link href="/" className="hover:text-brand-perk transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/catering/small-gatherings-bangalore" className="hover:text-brand-perk transition-colors text-white/70">
              Catering
            </Link>
            <span>/</span>
            <span className="text-brand-perk font-semibold">Live Food Counters</span>
          </nav>

          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>🥟</span> Interactive Sizzle & Street Magic
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              Live Food Counters for{" "}
              <span className="text-brand-perk">Home Events in Bangalore</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              Turn your living room or terrace into a buzzing gourmet food street. Our master chefs prepare fresh, hot, and customized bites right before your guests.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Book Live Counters on WhatsApp</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/private-chef-home-party-bangalore"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                Hire Private Chef
              </Link>
            </div>
          </header>

          {/* Counters Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
              <h3 className="text-2xl font-bold text-white mb-2">Street-Style Chaat</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-4">
                Crispy pani puris, creamy dahi puris, papdi chaat, and sev puri freshly crafted live to your guests' spice preference.
              </p>
              <div className="text-xs font-bold text-brand-perk">Crowd Favorite</div>
            </div>
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
              <h3 className="text-2xl font-bold text-white mb-2">Artisanal Pasta & Grills</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-4">
                Penne & Fusilli tossed in rich Arrabbiata, creamy Alfredo, or Pesto sauces with fresh herbs and parmesan shavings.
              </p>
              <div className="text-xs font-bold text-brand-perk">Interactive Dining</div>
            </div>
            <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
              <h3 className="text-2xl font-bold text-white mb-2">Dessert Bowl Stations</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-4">
                Golden Kesar Lencha bowls, warm gulab jamuns with rabdi, and miniature dessert shooters prepped live.
              </p>
              <div className="text-xs font-bold text-brand-perk">Sweet Finale</div>
            </div>
          </section>

          {/* Inclusions and Post-Event Cleanup */}
          <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 mb-16 text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-2">Includes Full Crew Cleanup</h3>
            <p className="text-sm text-white/70">
              We bring our own counters, burners, disposables, and serving ware. After service, our crew cleans up the counter space and clears away all trash. Zero hassle for the host!
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
