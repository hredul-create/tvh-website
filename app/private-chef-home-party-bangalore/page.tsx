import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hire Private Chef for House Party in Bangalore | Live Catering - TVH",
  description:
    "Hire experienced private chefs for house parties and private events in Bangalore. Fresh multi-cuisine menus, live chaat and pasta counters, gourmet buffets, and zero kitchen cleanup.",
  keywords: [
    "private chef for home party bangalore",
    "hire chef for house party bangalore",
    "cook for party at home bangalore",
    "private party chef bangalore",
    "live food counters for home event bangalore",
    "small gathering catering bangalore",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/private-chef-home-party-bangalore",
  },
  openGraph: {
    title: "Hire Private Chef for House Party in Bangalore | The Vibe House",
    description:
      "Gourmet private chefs cooking live at your home party in Bangalore. Indiranagar, Koramangala, Whitefield, Lavelle Road. Book now on WhatsApp!",
    url: "https://thevibehouse.in/private-chef-home-party-bangalore",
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
      name: "Private Chef for Home Parties Bangalore",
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
        "Professional private chef service preparing live gourmet appetizers, main courses, hot chafing buffet dishes, and live counters at your residence in Bangalore.",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "3499",
        highPrice: "29999",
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
          name: "Private Chef for Home Party Bangalore",
          item: "https://thevibehouse.in/private-chef-home-party-bangalore",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do your private chefs bring their own cookware and ingredients?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Our chefs and catering crew arrive with premium ingredients, specialized cooking utensils, chafing dishes, and serving equipment. You do not need to prep anything in your kitchen.",
          },
        },
        {
          "@type": "Question",
          name: "What cuisines do TVH private chefs specialize in?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We specialize in authentic North Indian, Dal Amritsari specialties, Pan-Asian dimsums and wok dishes, Italian pastas and wood-fired style pizzas, live street-style chaat, and artisanal Indian desserts.",
          },
        },
        {
          "@type": "Question",
          name: "Do your chefs clean the kitchen after cooking?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Full kitchen and counter cleanup is included in every booking. Our team leaves your kitchen clean, sanitized, and tidy.",
          },
        },
      ],
    },
  ],
};

export default function PrivateChefPage() {
  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      "Hi TVH! I want to hire a Private Chef for a party at home in Bangalore. Could you share menu options and pricing?"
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
            <span className="text-brand-perk font-semibold">
              Private Chef for Home Party Bangalore
            </span>
          </nav>

          {/* Hero */}
          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>👨‍🍳</span> Restaurant Quality in Your Living Room
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              Hire a Private Chef for Your{" "}
              <span className="text-brand-perk">Home Party in Bangalore</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              Skip cold food delivery and cooking fatigue. Our master chefs prepare fresh, sizzling delicacies and live counters right in front of your guests.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Hire Private Chef on WhatsApp</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/catering/live-food-counters"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                Explore Live Food Counters
              </Link>
            </div>
          </header>

          {/* Menu & Live Counters Showcase */}
          <section className="mb-20">
            <h2 className="text-2xl sm:text-4xl font-black text-white text-center mb-12 tracking-tight">
              Live Counters & Culinary Experiences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">🍲</div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Live Buffet & Warmers
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  Authentic Dal Amritsari, aromatic biryanis, slow-cooked gravies served in polished golden chafing warmers with custom signage.
                </p>
                <span className="text-xs font-bold text-brand-perk uppercase tracking-wider">
                  Includes Hospitality Crew
                </span>
              </div>
              <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">🥟</div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Interactive Live Counters
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  Fresh Delhi-style chaat counters, live pasta stations, sizzling appetizers, and sliders customized on the spot for each guest.
                </p>
                <span className="text-xs font-bold text-brand-perk uppercase tracking-wider">
                  Interactive Guest Experience
                </span>
              </div>
              <div className="p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">🍨</div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Artisanal Dessert Stations
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-4">
                  Golden Kesar Lencha, hot gulab jamuns, gourmet cheesecakes, and custom dessert bowls that leave an indelible impression.
                </p>
                <span className="text-xs font-bold text-brand-perk uppercase tracking-wider">
                  Handcrafted Sweet Indulgence
                </span>
              </div>
            </div>
          </section>

          {/* Social Proof Gallery Links */}
          <section className="mb-20 p-8 sm:p-12 rounded-[2.5rem] bg-white/[0.03] border border-white/10 text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Trusted by 500+ Bangalore Event Hosts
            </h2>
            <p className="text-white/75 mb-8 max-w-2xl mx-auto leading-relaxed">
              From tech founders hosting weekend game nights to families celebrating 1st birthdays and anniversaries, our chefs make food the star of the night.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/house-party-planner-bangalore"
                className="px-6 py-3 rounded-full bg-white/5 hover:bg-brand-perk hover:text-[#14140F] border border-white/10 text-sm font-semibold transition-all"
              >
                Complete House Party Planners
              </Link>
              <Link
                href="/catering/small-gatherings-bangalore"
                className="px-6 py-3 rounded-full bg-white/5 hover:bg-brand-perk hover:text-[#14140F] border border-white/10 text-sm font-semibold transition-all"
              >
                Small Gathering Catering (10–50 Pax)
              </Link>
              <Link
                href="/packages/house-party-all-in-one"
                className="px-6 py-3 rounded-full bg-white/5 hover:bg-brand-perk hover:text-[#14140F] border border-white/10 text-sm font-semibold transition-all"
              >
                All-in-One Party Package
              </Link>
            </div>
          </section>

          {/* FAQs */}
          <section className="mb-16">
            <h2 className="text-2xl sm:text-4xl font-black text-white text-center mb-10 tracking-tight">
              Frequently Asked Questions About Private Chefs
            </h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="font-bold text-white text-lg mb-2">
                  What is the minimum group size for hiring a chef?
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  We cater to intimate gatherings of as few as 8–10 people up to 100+ guests. Our chef and menu packages are dynamically scaled to ensure the best per-person pricing.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="font-bold text-white text-lg mb-2">
                  Are discounts available for private chefs?
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Yes, we offer up to 10% seasonal discounts depending on booking date and party demand. Speak to our coordinator on WhatsApp to get the best seasonal rate.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
