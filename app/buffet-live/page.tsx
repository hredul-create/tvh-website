import { Metadata } from "next";
import BuffetLiveClient from "./BuffetLiveClient";

export const metadata: Metadata = {
  title: "Buffet + Live | Hot Gourmet Spreads & Live Chef Stations Bangalore - TVH",
  description:
    "Explore luxury buffet setups in polished brass chafers and interactive live chef stations for house parties and private events across Bangalore.",
  keywords: [
    "buffet live catering bangalore",
    "live food counters bangalore",
    "house party buffet catering bangalore",
    "private event buffet packages",
    "live chaat pasta counters bangalore",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/buffet-live",
  },
  openGraph: {
    title: "Buffet + Live | Hot Gourmet Spreads & Live Chef Stations Bangalore",
    description:
      "Interactive live food stations and hot gourmet buffet spreads with full service across Bangalore.",
    url: "https://thevibehouse.in/buffet-live",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/3d-elements/buffet_live_final.png", width: 500, height: 400 }],
  },
};

export default function BuffetLivePage() {
  return <BuffetLiveClient />;
}
