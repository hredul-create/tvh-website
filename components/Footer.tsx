import Link from "next/link";
import { Instagram, Phone } from "lucide-react";
import { WHATSAPP_DISPLAY_NUMBER } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black/10 pt-20 pb-10 relative z-10 mt-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6 inline-flex group">
              <div className="w-10 h-10 bg-brand text-white font-bold text-xl flex items-center justify-center rounded-xl shadow-md group-hover:scale-105 transition-transform">
                T
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">The Vibe House</span>
            </Link>
            <p className="text-gray-500 mb-6 font-medium leading-relaxed">
              Powered by NxtMeal.<br />
              Event management reimagined for the modern host.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/the.vibehouse.official/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Follow The Vibe House on Instagram"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-brand hover:text-white transition-colors shadow-sm border border-gray-100"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-xs sm:text-sm">Party Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/house-party-planner-bangalore" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  House Party Planners
                </Link>
              </li>
              <li>
                <Link href="/private-chef-home-party-bangalore" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Private Chefs for Parties
                </Link>
              </li>
              <li>
                <Link href="/catering/small-gatherings-bangalore" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Small Gathering Catering
                </Link>
              </li>
              <li>
                <Link href="/catering/live-food-counters" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Live Food & Chaat Counters
                </Link>
              </li>
              <li>
                <Link href="/packages/house-party-all-in-one" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  All-in-One Party Package
                </Link>
              </li>
              <li>
                <Link href="/luxury-home-events-bangalore" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Luxury Villa & HNI Events
                </Link>
              </li>
              <li>
                <Link href="/catering/housewarming-party-bangalore" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Housewarming Caterers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-xs sm:text-sm">Bangalore Localities</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/locations/indiranagar/house-party-planner" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Indiranagar Party Planners
                </Link>
              </li>
              <li>
                <Link href="/locations/koramangala/party-planner" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Koramangala Event Setup
                </Link>
              </li>
              <li>
                <Link href="/locations/hsr-layout/house-party-setup" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  HSR Layout House Parties
                </Link>
              </li>
              <li>
                <Link href="/locations/whitefield/kids-birthday-planner" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Whitefield Birthday Organizers
                </Link>
              </li>
              <li>
                <Link href="/locations/sarjapur-road/housewarming-party" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Sarjapur Road Caterers
                </Link>
              </li>
              <li>
                <Link href="/locations/sadashivnagar/luxury-events" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Sadashivnagar Private Events
                </Link>
              </li>
              <li>
                <Link href="/locations/lavelle-road/boutique-events" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Lavelle Road Soirees
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-xs sm:text-sm">Contact & Booking</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/create-your-party" className="inline-block text-brand font-bold hover:underline transition-all">
                  Build Your Party Package →
                </Link>
              </li>
              <li>
                <a href="https://play.google.com/store/apps/details?id=com.localzi.nxtmeal&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand font-medium transition-colors">
                  Download Mobile App
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-500 pt-2">
                <Phone size={18} className="text-brand shrink-0" />
                <a href={`tel:${WHATSAPP_DISPLAY_NUMBER.replace(/\s+/g, '')}`} className="font-medium hover:text-brand transition-colors">
                  {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <div className="w-3.5 h-3.5 rounded-full bg-green-500 animate-pulse shrink-0" />
                <span className="font-medium">Active Across Bangalore</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm font-medium">© {new Date().getFullYear()} The Vibe House. All rights reserved.</p>
          <p className="text-gray-400 text-sm font-medium flex items-center gap-1">
            Made with <span className="text-brand">♥</span> in Bangalore
          </p>
        </div>
      </div>
    </footer>
  );
}
