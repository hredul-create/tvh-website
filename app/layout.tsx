import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thevibehouse.in"),
  title: {
    default: "The Vibe House | #1 House Party Planners & Event Organizers Bangalore",
    template: "%s | The Vibe House",
  },
  description:
    "Bangalore's leading end-to-end house party planners. From live gourmet chefs and custom theme decor to photography and hassle-free cleanup crew. 500+ celebrations hosted across Bangalore. Book now!",
  keywords: [
    "house party planner bangalore",
    "private party organizers bangalore",
    "private chef for home party bangalore",
    "party catering for small gatherings bangalore",
    "house party setup bangalore",
    "luxury party planners in bangalore",
    "complete house party package bangalore",
    "live food counters for home event bangalore",
    "housewarming party caterers bangalore",
    "kids birthday party organizers whitefield",
    "birthday party planner in indiranagar",
    "the vibe house bangalore",
  ],
  authors: [{ name: "The Vibe House Team", url: "https://thevibehouse.in" }],
  creator: "The Vibe House",
  publisher: "The Vibe House",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://thevibehouse.in",
  },
  openGraph: {
    title: "The Vibe House | #1 House Party Planners & Event Organizers Bangalore",
    description:
      "Party Tumhari. Tension Humari. Enjoy your own party—food, decor, staff, and cleanup delivered seamlessly across Bangalore.",
    url: "https://thevibehouse.in",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/gallery/chat_stage_one.jpg",
        width: 1200,
        height: 630,
        alt: "The Vibe House Bangalore - Turnkey Party Celebrations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Vibe House | House Party Planners Bangalore",
    description:
      "End-to-end house party planning in Bangalore. Live chefs, custom decor, cakes, and post-party cleanup crew.",
    images: ["/gallery/chat_stage_one.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://thevibehouse.in/#organization",
      name: "The Vibe House",
      url: "https://thevibehouse.in",
      logo: "https://thevibehouse.in/logo.png",
      sameAs: ["https://www.instagram.com/the.vibehouse.official/"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-761-952-3041",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["en", "hi", "kn"],
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "EventPlanner"],
      "@id": "https://thevibehouse.in/#localbusiness",
      name: "The Vibe House - House Party Planners & Event Organizers",
      image: "https://thevibehouse.in/gallery/chat_stage_one.jpg",
      telephone: "+91-761-952-3041",
      url: "https://thevibehouse.in",
      priceRange: "₹₹ - ₹₹₹₹",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 12.9716,
        longitude: 77.5946,
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Indiranagar, Bengaluru" },
        { "@type": "AdministrativeArea", name: "Koramangala, Bengaluru" },
        { "@type": "AdministrativeArea", name: "HSR Layout, Bengaluru" },
        { "@type": "AdministrativeArea", name: "Whitefield, Bengaluru" },
        { "@type": "AdministrativeArea", name: "Sarjapur Road, Bengaluru" },
        { "@type": "AdministrativeArea", name: "Sadashivnagar, Bengaluru" },
        { "@type": "AdministrativeArea", name: "Lavelle Road, Bengaluru" },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "23:00",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="geo.region" content="IN-KA" />
        <meta name="geo.placename" content="Bengaluru" />
        <meta name="geo.position" content="12.9716;77.5946" />
        <meta name="ICBM" content="12.9716, 77.5946" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var params = new URLSearchParams(window.location.search);
                  var urlTheme = params.get('theme');
                  var saved = (urlTheme === 'light' || urlTheme === 'dark') ? urlTheme : localStorage.getItem('tvh-theme');
                  var theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
                  if (urlTheme && (urlTheme === 'light' || urlTheme === 'dark')) {
                    localStorage.setItem('tvh-theme', urlTheme);
                  }
                  document.documentElement.classList.remove('light', 'dark');
                  document.documentElement.classList.add(theme);
                  document.documentElement.setAttribute('data-theme', theme);
                  document.documentElement.style.colorScheme = theme;
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className={`${inter.variable} ${instrumentSerif.variable} font-sans antialiased text-text-main selection:bg-brand-accent/20`}>
        <ThemeProvider>
          <div className="relative z-0">
            <Navbar />
            {children}
            <FloatingWhatsApp />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
