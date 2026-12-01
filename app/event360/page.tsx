import { Metadata } from "next";
import Event360Client from "./Event360Client";

export const metadata: Metadata = {
  title: "Event360 | End-to-End Turnkey Party & Celebration Studio Bangalore",
  description:
    "Design your complete dream celebration with The Vibe House Event360. Mix & match Cake, Food & Live Counters, Themed Decor, Photography, and Return Gifts with instant cart pricing and WhatsApp booking.",
  keywords: [
    "event360 bangalore",
    "turnkey party celebration bangalore",
    "house party cake decor food photography",
    "party return gifts bangalore",
    "end to end event planner bangalore",
    "all in one celebration setup",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/event360",
  },
  openGraph: {
    title: "Event360 | All-In-One Turnkey Celebration Studio Bangalore",
    description:
      "Pick your Cake, Food, Decor, Photography, and Return Gifts in one interactive cart. Complete turnkey celebration management by The Vibe House.",
    url: "https://thevibehouse.in/event360",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/3d-elements/event360_vibrant_final.png", width: 800, height: 800 }],
  },
};

export default function Event360Page() {
  return <Event360Client />;
}
