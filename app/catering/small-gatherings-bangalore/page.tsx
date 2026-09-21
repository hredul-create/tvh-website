import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Party Catering for Small Gatherings in Bangalore (10-50 Pax) | TVH",
  description:
    "Premium party catering for small gatherings in Bangalore. Fresh gourmet food, hot chafing buffet setups, live street food counters, and zero post-party kitchen mess.",
  keywords: [
    "party catering for small gatherings bangalore",
    "small house party catering bangalore",
    "home event catering bangalore",
    "mini buffet catering bangalore",
    "catering for 20 people bangalore",
    "intimate party food bangalore",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/catering/small-gatherings-bangalore",
  },
  openGraph: {
    title: "Party Catering for Small Gatherings in Bangalore | The Vibe House",
    description:
      "Gourmet catering customized for 10 to 50 guests across Bangalore. Hot buffets, live food counters, and complete cleanup.",
    url: "https://thevibehouse.in/catering/small-gatherings-bangalore",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/gallery/gdrive_event_1.jpg", width: 1200, height: 630 }],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Small Gathering Party Catering Bangalore",
      provider: {
        "@type": "LocalBusiness",
        name: "The Vibe House",
        telephone: "+91-761-952-3041",
        url: "https://thevibehouse.in",
      },
      areaServed: {
        "@type": "City",
        name: "Bengaluru",
      },
      description:
        "Bespoke catering for small intimate parties of 10 to 50 guests. Live food stations, hot gourmet buffets, and post-event cleanup included.",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "499",
        highPrice: "1499",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceType: "https://schema.org/PerUnit",
          unitText: "per plate",
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://thevibehouse.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Catering",
          item: "https://thevibehouse.in/catering/small-gatherings-bangalore",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Small Gatherings Bangalore",
          item: "https://thevibehouse.in/catering/small-gatherings-bangalore",
        },
      ],
    },
  ],
};

export default function SmallGatheringsCateringPage() {
  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      "Hi TVH! I am looking for party catering for a small gathering in Bangalore. Could you share menu packages for my guest count?"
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
            <span className="text-white/70">Catering</span>
            <span>/</span>
            <span className="text-brand-perk font-semibold">
              Small Gatherings Bangalore
            </span>
          </nav>

          {/* Hero */}
          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>🍽️</span> Perfectly Portioned For 10–50 Guests
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              Party Catering for Small Gatherings in{" "}
              <span className="text-brand-perk">Bangalore</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              Most caterers reject small parties, and food delivery gets cold and messy. TVH solves this with hot gourmet buffet setups and live counters tailored for 10 to 50 guests.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Get Catering Quote on WhatsApp</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/private-chef-home-party-bangalore"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                Explore Private Chef Hire
              </Link>
            </div>
          </header>

          {/* Advantages */}
          <section className="mb-20">
            <h2 className="text-2xl sm:text-4xl font-black text-white text-center mb-12 tracking-tight">
              Why TVH Small Gathering Catering is Different
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">🔥</div>
                <h3 className="text-2xl font-bold text-white mb-2">Served Sizzling Hot</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  We bring elegant golden chafing warmers and table displays so your food stays warm and fresh throughout the party.
                </p>
              </div>
              <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">📊</div>
                <h3 className="text-2xl font-bold text-white mb-2">Zero Minimum Pax Trap</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Whether you are 12 friends celebrating a birthday or 35 colleagues for an office win, we cater without arbitrary minimum quotas.
                </p>
              </div>
              <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">✨</div>
                <h3 className="text-2xl font-bold text-white mb-2">Complete Cleanup Crew</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Our crew packs up excess food neatly, cleans the buffet station, wipes surfaces, and clears plates so the host has zero chores.
                </p>
              </div>
            </div>
          </section>

          {/* Popular Menus */}
          <section className="mb-20 p-8 sm:p-12 rounded-[2.5rem] bg-white/[0.03] border border-white/10">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">
              Popular Small Gathering Menu Combinations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-white/10">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-white text-lg">The Gourmet House Buffet</h3>
                  <span className="text-brand-perk text-xs font-black uppercase">Top Pick</span>
                </div>
                <p className="text-sm text-white/70 mb-4">
                  3 Live Starters (Paneer Tikka / Chicken Skewers / Dimsums), Authentic Dal Amritsari, Biryani, Butter Naans, and Artisanal Kesar Lencha dessert.
                </p>
                <div className="text-xs text-white/50">Ideal for 15–40 guests</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-white/10">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-white text-lg">Live Street Chaat & Grill Combo</h3>
                  <span className="text-brand-perk text-xs font-black uppercase">Interactive</span>
                </div>
                <p className="text-sm text-white/70 mb-4">
                  Fresh Golgappe, Sev Puri, Bhel Puri made live by our chaat master, paired with sizzling sliders, skewers, and hot dessert bowls.
                </p>
                <div className="text-xs text-white/50">Ideal for 10–30 guests</div>
              </div>
            </div>
          </section>

          {/* Seasonal Discount Notice */}
          <div className="mb-16 p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
            <p className="text-sm text-white/80">
              💡 <span className="font-bold text-white">Seasonal Discount Notice:</span> Up to 10% seasonal discounts are available on select dates. Contact our catering concierge on WhatsApp to check availability for your event date.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
