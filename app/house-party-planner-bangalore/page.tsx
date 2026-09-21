import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "House Party Planner Bangalore | Turnkey Decor, Chefs & Cleanup - TVH",
  description:
    "Planning a house party in Bangalore? The Vibe House delivers turnkey celebrations—gourmet live food, aesthetic theme decor, custom cakes, sound, and complete post-event cleanup. Stop stressing, start celebrating!",
  keywords: [
    "house party planner bangalore",
    "house party setup bangalore",
    "private party organizers bangalore",
    "complete house party package bangalore",
    "turnkey party planners bangalore",
    "house party planners indiranagar koramangala",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/house-party-planner-bangalore",
  },
  openGraph: {
    title: "House Party Planner Bangalore | Turnkey Decor, Chefs & Cleanup - TVH",
    description:
      "Turnkey house parties across Indiranagar, Koramangala, HSR, Whitefield & Sarjapur. Food, decor, staff, and post-party cleanup included.",
    url: "https://thevibehouse.in/house-party-planner-bangalore",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/gallery/chat_stage_one.jpg", width: 1200, height: 630 }],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Turnkey House Party Planning Bangalore",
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
        "Full-stack house party planning including live catering chefs, custom theme decor, milestone cakes, and complete post-event cleanup.",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "4999",
        highPrice: "49999",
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
          name: "House Party Planner Bangalore",
          item: "https://thevibehouse.in/house-party-planner-bangalore",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is included in TVH's Bangalore house party package?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "TVH provides live gourmet food & catering counters, aesthetic theme decor, custom milestone cakes, event photography, and a dedicated crew that stays after the party to clean up your space completely.",
          },
        },
        {
          "@type": "Question",
          name: "Which areas in Bangalore do you cater to?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We cater across all Bangalore localities including Indiranagar, Koramangala, HSR Layout, Whitefield, Sarjapur Road, Lavelle Road, Sadashivnagar, and JP Nagar.",
          },
        },
        {
          "@type": "Question",
          name: "Do you supply bar setups or bartenders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The Vibe House does not provide alcohol, bar setups, mixers, or bartenders. We specialize in live culinary experiences, artisanal mocktails, custom theme decor, live entertainment, and post-party cleaning.",
          },
        },
      ],
    },
  ],
};

export default function HousePartyPlannerBangalorePage() {
  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      "Hi TVH! I want to plan a House Party in Bangalore. Could you share package options and availability?"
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
              House Party Planner Bangalore
            </span>
          </nav>

          {/* Hero Section */}
          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>★</span> Bangalore's #1 House Party Planners
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              Turnkey House Party Planners in{" "}
              <span className="text-brand-perk">Bangalore</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              Party tumhari, tension humari. Food, custom decor, live activities,
              and full cleanup crew—delivered seamlessly to your home, apartment, or villa.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Book on WhatsApp</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/create-your-party"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                Customize Your Party Package
              </Link>
            </div>
          </header>

          {/* Inclusions Grid */}
          <section className="mb-20">
            <h2 className="text-2xl sm:text-4xl font-black text-white text-center mb-12 tracking-tight">
              Everything Handled Under One Roof
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">👨‍🍳</div>
                <h3 className="text-xl font-bold text-white mb-2">Live Gourmet Chefs</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Hot starters, chaat counters, authentic main courses, and artisanal desserts prepped live in your home.
                </p>
              </div>
              <div className="p-6 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">✨</div>
                <h3 className="text-xl font-bold text-white mb-2">Aesthetic Theme Decor</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Neon signs, balloon installations, shimmer backdrops, and mood lighting designed for epic photos.
                </p>
              </div>
              <div className="p-6 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">🎂</div>
                <h3 className="text-xl font-bold text-white mb-2">Custom Designer Cakes</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Handcrafted milestone cakes, custom fondant toppers, and bespoke dessert spreads made fresh to order.
                </p>
              </div>
              <div className="p-6 rounded-[2rem] bg-[#1A1A1A] border-2 border-white/10 hover:border-brand-perk/50 transition-all">
                <div className="text-3xl mb-4">🧹</div>
                <h3 className="text-xl font-bold text-white mb-2">Dedicated Cleanup Crew</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Our professional crew stays post-event to clean up tables, kitchen counters, and trash. Zero morning-after headache.
                </p>
              </div>
            </div>
          </section>

          {/* Local Area Coverage */}
          <section className="mb-20 p-8 sm:p-12 rounded-[2.5rem] bg-white/[0.03] border border-white/10">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Catering Across Bangalore's Top Localities
            </h2>
            <p className="text-white/75 mb-8 max-w-3xl leading-relaxed">
              Whether you are hosting a rooftop terrace party in Indiranagar, a weekend gathering in Koramangala, or a villa celebration in Whitefield or Sarjapur Road, TVH brings complete event infrastructure right to your doorstep.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { name: "Indiranagar", href: "/locations/indiranagar/house-party-planner" },
                { name: "Koramangala", href: "/locations/koramangala/party-planner" },
                { name: "HSR Layout", href: "/locations/hsr-layout/house-party-setup" },
                { name: "Whitefield", href: "/locations/whitefield/villa-party-setup" },
                { name: "Sarjapur Road", href: "/locations/sarjapur-road/housewarming-party" },
                { name: "Sadashivnagar", href: "/locations/sadashivnagar/luxury-events" },
                { name: "Lavelle Road", href: "/locations/lavelle-road/boutique-events" },
              ].map((loc, idx) => (
                <Link
                  key={idx}
                  href={loc.href}
                  className="px-4 py-2 rounded-full bg-white/5 hover:bg-brand-perk hover:text-[#14140F] border border-white/10 text-sm font-semibold transition-all"
                >
                  {loc.name} Party Planners
                </Link>
              ))}
            </div>
          </section>

          {/* Pricing & Seasonal Discount Notice */}
          <section className="mb-20 p-8 rounded-[2rem] bg-[#1A1A1A] border-2 border-brand-perk/40">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-brand-perk text-[#14140F] mb-3 inline-block">
                  Special Offer
                </span>
                <h3 className="text-2xl font-black text-white mb-2">
                  Up to 10% Seasonal Discount Available
                </h3>
                <p className="text-sm text-white/70 max-w-xl">
                  Discounts are seasonal and vary depending on party dates and demand. Some dates qualify for exclusive 10% discounts. Connect with our expert for your instant customized quote.
                </p>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-brand-perk text-[#14140F] font-black text-sm hover:scale-105 transition-all whitespace-nowrap"
              >
                Claim Seasonal Quote →
              </a>
            </div>
          </section>

          {/* FAQs */}
          <section className="mb-16">
            <h2 className="text-2xl sm:text-4xl font-black text-white text-center mb-10 tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="font-bold text-white text-lg mb-2">
                  How much does a house party setup cost in Bangalore?
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Our customized party experiences typically range from ₹4,999 to ₹49,999 depending on your guest count, culinary menu choices, theme decor complexity, and live counters. We offer completely transparent quotations with zero hidden charges.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="font-bold text-white text-lg mb-2">
                  Who handles the cleanup after the party?
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  The Vibe House crew handles full post-event cleanup! We pack up leftover food, wipe down dining areas, collect disposables, and leave your house spotless so you can enjoy your morning peacefully.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="font-bold text-white text-lg mb-2">
                  How far in advance should I book?
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  We recommend booking at least 24 to 48 hours in advance for weekend parties. For weekday gatherings, same-day and next-day slots are often available subject to crew schedule.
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
