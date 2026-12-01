import { Metadata } from "next";
import BuffetLiveClient from "../buffet-live/BuffetLiveClient";

export const metadata: Metadata = {
  title: "Party Catering Packages & Live Food Stations Bangalore | The Vibe House",
  description:
    "Browse our complete catalog of curated party packages, drop & go boxes, live chef counters, and gourmet buffet spreads across Bangalore.",
  alternates: {
    canonical: "https://thevibehouse.in/packages",
  },
};

export default function PackagesPage() {
  return <BuffetLiveClient />;
}
