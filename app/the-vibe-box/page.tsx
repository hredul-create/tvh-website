import { Metadata } from "next";
import TheVibeBoxClient from "./TheVibeBoxClient";

export const metadata: Metadata = {
  title: "The Vibe Box | Signature Drop & Go Party Boxes & Live Setups Bangalore",
  description:
    "Order curated gourmet party food boxes, snackbox platters, and live chef experiences delivered fresh across Bangalore. Chef-crafted menus, drop & go setups, and zero cleanup stress.",
  keywords: [
    "the vibe box bangalore",
    "party food box delivery bangalore",
    "snackbox platters bangalore",
    "house party catering box",
    "drop and go food boxes bangalore",
    "live chef food box bangalore",
  ],
  alternates: {
    canonical: "https://thevibehouse.in/the-vibe-box",
  },
  openGraph: {
    title: "The Vibe Box | Signature Drop & Go Party Boxes Bangalore",
    description:
      "Chef-crafted gourmet party boxes and live setups delivered directly to your doorstep. Unbox delight with The Vibe House.",
    url: "https://thevibehouse.in/the-vibe-box",
    siteName: "The Vibe House",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/3d-elements/the_vibe_box_shadow.png", width: 859, height: 689 }],
  },
};

export default function TheVibeBoxPage() {
  return <TheVibeBoxClient />;
}
