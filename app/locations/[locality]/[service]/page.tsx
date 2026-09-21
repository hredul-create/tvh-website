import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";

interface Props {
  params: {
    locality: string;
    service: string;
  };
}

const LOCALITIES: Record<
  string,
  { name: string; landmark: string; societies: string; vibe: string }
> = {
  indiranagar: {
    name: "Indiranagar",
    landmark: "100 Feet Road & Defence Colony",
    societies: "Terrace penthouses & colonial bungalows across Defence Colony and HAL 2nd Stage",
    vibe: "High-energy house parties, rooftop celebrations & craft food gatherings",
  },
  koramangala: {
    name: "Koramangala",
    landmark: "Koramangala 3rd, 4th & 5th Blocks",
    societies: "Tech founders, startup hubs & luxury apartments across 4th Block and Raheja Residency",
    vibe: "Weekend founder mixers, game nights, birthdays & terrace soirees",
  },
  "hsr-layout": {
    name: "HSR Layout",
    landmark: "Sector 1 to Sector 7",
    societies: "Independent row-houses, tech residential belts & modern flats",
    vibe: "Milestone birthdays, casual house parties, live chaat & family celebrations",
  },
  whitefield: {
    name: "Whitefield",
    landmark: "ITPL Road & ECC Road",
    societies: "Prestige Lakeside Habitat, Adarsh Palm Meadows, Chaithanya Smaran & luxury villas",
    vibe: "Kids theme birthdays, sprawling lawn villa parties & community gatherings",
  },
  "sarjapur-road": {
    name: "Sarjapur Road",
    landmark: "Sarjapur-Outer Ring Road Junction",
    societies: "Prestige Ferns Residency, Sobha Silicon Oasis & expansive gated communities",
    vibe: "Housewarming Griha Pravesh feasts, family celebrations & barbecue setups",
  },
  sadashivnagar: {
    name: "Sadashivnagar",
    landmark: "Upper Palace Orchards & Sankey Tank",
    societies: "Stately private residences, executive estates & heritage homes",
    vibe: "Intimate luxury dinners, milestone anniversaries & bespoke private chef evenings",
  },
  "lavelle-road": {
    name: "Lavelle Road",
    landmark: "UB City & Vittal Mallya Road",
    societies: "Ultra-luxury penthouses & central Bangalore executive suites",
    vibe: "Boutique private celebrations, sit-down dinners & sophisticated soirees",
  },
};

const SERVICES: Record<
  string,
  { title: string; subtitle: string; icon: string }
> = {
  "house-party-planner": {
    title: "House Party Planner",
    subtitle: "Turnkey house parties with live chefs, aesthetic theme decor, and full cleanup crew.",
    icon: "🎉",
  },
  "birthday-planner": {
    title: "Birthday Party Planner",
    subtitle: "Milestone adult & family birthday parties with custom cakes, photo backdrops, and live counters.",
    icon: "🎂",
  },
  "party-planner": {
    title: "Event & Party Organizers",
    subtitle: "End-to-end party organization for weekend celebrations, terrace parties, and gatherings.",
    icon: "✨",
  },
  "anniversary-planner": {
    title: "Anniversary Party Organizers",
    subtitle: "Romantic and milestone anniversary setups with ambient lighting and curated multi-course menus.",
    icon: "🥂",
  },
  "house-party-setup": {
    title: "House Party Setup",
    subtitle: "Lighting, sound, balloon installations, and buffet chafing warmers brought to your doorstep.",
    icon: "💡",
  },
  "kids-birthday-planner": {
    title: "Kids Birthday Party Organizers",
    subtitle: "Interactive cartoon & adventure theme decor, custom designer cakes, and live fun food counters.",
    icon: "🎈",
  },
  "villa-party-setup": {
    title: "Backyard & Villa Party Setup",
    subtitle: "Sprawling lawn setups, fairy canopies, live grilling counters, and full hospitality team.",
    icon: "🏡",
  },
  "housewarming-party": {
    title: "Housewarming Party Caterers",
    subtitle: "Traditional and festive housewarming buffets with sacred decor and spotless cleaning crew.",
    icon: "🪔",
  },
  "luxury-events": {
    title: "Luxury Event Planners",
    subtitle: "White-glove private dining, high-end floral installations, and discreet hospitality managers.",
    icon: "💎",
  },
  "boutique-events": {
    title: "Boutique Event Planner",
    subtitle: "Curated private soirees and intimate gatherings with bespoke menus and zero stress.",
    icon: "🌟",
  },
};

export async function generateStaticParams() {
  const routes = [
    { locality: "indiranagar", service: "house-party-planner" },
    { locality: "indiranagar", service: "birthday-planner" },
    { locality: "koramangala", service: "party-planner" },
    { locality: "koramangala", service: "anniversary-planner" },
    { locality: "hsr-layout", service: "house-party-setup" },
    { locality: "whitefield", service: "kids-birthday-planner" },
    { locality: "whitefield", service: "villa-party-setup" },
    { locality: "sarjapur-road", service: "housewarming-party" },
    { locality: "sadashivnagar", service: "luxury-events" },
    { locality: "lavelle-road", service: "boutique-events" },
  ];
  return routes;
}

export function generateMetadata({ params }: Props): Metadata {
  const locality = LOCALITIES[params.locality];
  const service = SERVICES[params.service];

  if (!locality || !service) {
    return { title: "Party Planners in Bangalore | The Vibe House" };
  }

  const title = `${service.title} in ${locality.name} Bangalore | The Vibe House`;
  const description = `Top-rated ${service.title.toLowerCase()} in ${locality.name}, Bangalore (${locality.landmark}). Turnkey food, custom decor, milestone cakes & full post-event cleanup crew.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://thevibehouse.in/locations/${params.locality}/${params.service}`,
    },
    openGraph: {
      title,
      description,
      url: `https://thevibehouse.in/locations/${params.locality}/${params.service}`,
      siteName: "The Vibe House",
      locale: "en_IN",
      type: "website",
      images: [{ url: "/gallery/chat_stage_one.jpg", width: 1200, height: 630 }],
    },
  };
}

export default function LocalServicePage({ params }: Props) {
  const locality = LOCALITIES[params.locality];
  const service = SERVICES[params.service];

  if (!locality || !service) {
    notFound();
  }

  const waUrl =
    "https://wa.me/917619523041?text=" +
    encodeURIComponent(
      `Hi TVH! I am looking for a ${service.title} in ${locality.name}, Bangalore. Could you share packages and availability?`
    );

  const localSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in ${locality.name}, Bangalore`,
    provider: {
      "@type": "LocalBusiness",
      name: "The Vibe House",
      telephone: "+91-761-952-3041",
      url: "https://thevibehouse.in",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        streetAddress: locality.name,
      },
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${locality.name}, Bengaluru`,
    },
    description: service.subtitle,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
      />
      <main className="min-h-screen bg-transparent pt-32 sm:pt-36 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Breadcrumbs */}
          <nav className="text-xs sm:text-sm text-white/50 mb-8 flex items-center gap-2">
            <Link href="/" className="hover:text-brand-perk transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/70">Bangalore</span>
            <span>/</span>
            <span className="text-white/70">{locality.name}</span>
            <span>/</span>
            <span className="text-brand-perk font-semibold">{service.title}</span>
          </nav>

          <header className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-perk text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
              <span>{service.icon}</span> {locality.name} Local Event Crew
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {service.title} in{" "}
              <span className="text-brand-perk">{locality.name}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-medium mb-8">
              {service.subtitle} Trusted across {locality.societies}.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-perk text-[#14140F] font-black text-base hover:scale-105 transition-all shadow-[0_0_30px_rgba(190,255,80,0.4)] flex items-center justify-center gap-2"
              >
                <span>Connect with {locality.name} Team</span>
                <span className="text-lg">→</span>
              </a>
              <Link
                href="/packages/house-party-all-in-one"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/15 transition-all flex items-center justify-center"
              >
                View All-in-One Package
              </Link>
            </div>
          </header>

          {/* Locality Context Box */}
          <section className="mb-16 p-8 sm:p-12 rounded-[2.5rem] bg-[#1A1A1A] border-2 border-white/10">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Tailored For {locality.name} Celebrations
            </h2>
            <p className="text-white/75 leading-relaxed mb-6">
              Whether you are organizing an event near {locality.landmark} or in gated societies across {locality.name}, our local execution team arrives fully equipped with ingredients, cooking equipment, warmers, aesthetic decor, and trash bins.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/70">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-brand-perk font-bold block mb-1">Local Vibe:</span>
                {locality.vibe}
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-brand-perk font-bold block mb-1">Crew Promise:</span>
                Punctual setup, courteous hospitality, and zero post-party cleaning hassle for the host.
              </div>
            </div>
          </section>

          {/* Quick Cross-Links */}
          <div className="text-center mb-12">
            <h3 className="text-lg font-bold text-white mb-4">Explore More Bangalore Localities</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {Object.entries(LOCALITIES).map(([slug, loc]) => (
                <Link
                  key={slug}
                  href={`/locations/${slug}/${params.service === "kids-birthday-planner" ? "kids-birthday-planner" : "house-party-planner"}`}
                  className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-brand-perk hover:text-[#14140F] border border-white/10 text-xs font-semibold transition-all"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
