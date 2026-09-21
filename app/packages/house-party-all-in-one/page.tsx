import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "All-in-One House Party Packages Bangalore | Food, Decor & Crew - TVH",
  description:
    "Book the ultimate all-in-one house party package in Bangalore. Includes live gourmet food, aesthetic theme decor, custom cake, photographer, and post-party cleanup crew. Instant WhatsApp booking.",
  keywords: [
    "complete house party package bangalore",
    "home party food and decor package bangalore",
    "all in one party packages bangalore",
    "turnkey party combo bangalore",
    "house party deals bangalore",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/packages/house-party-all-in-one",
  },
  openGraph: {
    title: "All-in-One House Party Packages Bangalore | The Vibe House",
    description:
      "Turnkey house party packages across Bangalore. Food, decor, staff, and post-event cleanup bundled into one transparent price.",
    url: "https://thevibehouse.in/packages/house-party-all-in-one",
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
      "@type": "Product",
      name: "All-in-One House Party Combo Package Bangalore",
      description:
        "Complete party solution covering live food catering, theme decor, sound, cake, and post-event cleaning crew.",
      brand: { "@type": "Brand", name: "The Vibe House" },
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "9999",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://thevibehouse.in" },
        { "@type": "ListItem", position: 2, name: "Packages", item: "https://thevibehouse.in/packages/house-party-all-in-one" },
        { "@type": "ListItem", position: 3, name: "All-in-One House Party Package", item: "https://thevibehouse.in/packages/house-party-all-in-one" },
      ],
    },
  ],
};

export default function AllInOnePackagePage() {
  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      "Hi TVH! I want to book the All-in-One House Party Package in Bangalore. Could you share package inclusions and available dates?"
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
            <span className="text-white/70">Packages</span>
            <span>/</span>
            <span className="text-brand-perk font-semibold">
              All-in-One House Party Package
            </span>
          </nav>

          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>🎁</span> The Zero-Hassle Host Formula
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              Complete House Party Package in{" "}
              <span className="text-brand-perk">Bangalore</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              Why coordinate with 5 different vendors? Get live culinary chefs, aesthetic theme decor, milestone cake, sound setup, and complete post-party cleanup bundled into one seamless booking.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Book Package on WhatsApp</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/create-your-party"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                Custom Package Estimator
              </Link>
            </div>
          </header>

          {/* Package Inclusions Checklist */}
          <section className="mb-20 p-8 sm:p-12 rounded-[2.5rem] bg-[#1A1A1A] border-2 border-brand-perk/40">
            <h2 className="text-2xl sm:text-4xl font-black text-white text-center mb-8">
              What Is Included in Your All-in-One Package
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-brand-perk font-black text-lg">✓</span>
                  <div>
                    <h3 className="font-bold text-white text-base">Live Hot Gourmet Buffet</h3>
                    <p className="text-sm text-white/70">3 Starters, 2 Curries (Dal Amritsari / Paneer / Butter Chicken), Biryani, Breads & Desserts served in golden warmers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-brand-perk font-black text-lg">✓</span>
                  <div>
                    <h3 className="font-bold text-white text-base">Aesthetic Balloon & Shimmer Decor</h3>
                    <p className="text-sm text-white/70">Custom photo backdrop, neon signs, mood lighting, and curated party entrance setup.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-brand-perk font-black text-lg">✓</span>
                  <div>
                    <h3 className="font-bold text-white text-base">Handcrafted Milestone Cake</h3>
                    <p className="text-sm text-white/70">Custom theme cake crafted by premier patissiers tailored to your occasion.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-brand-perk font-black text-lg">✓</span>
                  <div>
                    <h3 className="font-bold text-white text-base">Hospitality & Serving Crew</h3>
                    <p className="text-sm text-white/70">Uniformed TVH staff to serve hot food, refill plates, and assist your guests.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-brand-perk font-black text-lg">✓</span>
                  <div>
                    <h3 className="font-bold text-white text-base">Full Post-Party Cleanup</h3>
                    <p className="text-sm text-white/70">Our crew packs leftover food, clears disposable plates, and wipes surfaces clean so you wake up to a spotless house.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-brand-perk font-black text-lg">✓</span>
                  <div>
                    <h3 className="font-bold text-white text-base">Event Photography Option</h3>
                    <p className="text-sm text-white/70">Optional candid photographer to document your memories and provide ready-to-share reels.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pricing & Seasonal Note */}
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-white mb-2">Up to 10% Seasonal Discount Notice</h3>
            <p className="text-sm text-white/70 mb-4">
              Packages start from ₹9,999 for intimate groups. Discounts are seasonal and depend on date and demand. Contact us on WhatsApp for an instant customized estimate.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-full bg-brand-perk text-[#14140F] font-black text-sm hover:scale-105 transition-all"
            >
              Get Custom Package Quote →
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
