"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  LayoutGrid,
  Utensils,
  Palette,
  Cake,
  Camera,
  Check,
  Plus,
  Trash2,
  X,
  MessageCircle,
  Clock,
  Sparkles,
  ArrowRight,
  Info,
  ArrowLeft,
  ArrowUpDown,
  ZoomIn,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import ThemeToggle from "@/components/ThemeToggle";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

export interface GalleryAngle {
  label: string;
  image: string;
  caption: string;
}

export interface ItemOffer {
  id: string;
  category: "buffet" | "decor" | "cakes" | "photo" | "gifts";
  title: string;
  vendor: string;
  tagType: "kitchen" | "customisable" | "fixed";
  tagLabel: string;
  priceText: string;
  numericPrice: number;
  unitText?: string;
  image: string;
  caption: string;
  bgTint: string;
  customisationNote?: string;
  description?: string;
  features?: string[];
  gallery?: GalleryAngle[];
  guestOptions?: string[];
  guestLabel?: string;
  variantOptions?: string[];
  variantLabel?: string;
}

export const CATEGORIES = [
  { 
    id: "all", 
    label: "All", 
    icon: LayoutGrid, 
    bg: "bg-white/[0.08] text-white border border-white/20",
    activeRing: "ring-2 ring-brand-perk shadow-[0_0_20px_rgba(190,255,80,0.3)] text-brand-perk" 
  },
  { 
    id: "buffet", 
    label: "Food", 
    icon: Utensils, 
    bg: "bg-[#FF8C5F]/15 text-[#FF8C5F] border border-[#FF8C5F]/30",
    activeRing: "ring-2 ring-[#FF8C5F] shadow-[0_0_20px_rgba(255,140,95,0.35)]" 
  },
  { 
    id: "decor", 
    label: "Décor", 
    icon: Palette, 
    bg: "bg-[#C8A0FF]/15 text-[#C8A0FF] border border-[#C8A0FF]/30",
    activeRing: "ring-2 ring-[#C8A0FF] shadow-[0_0_20px_rgba(200,160,255,0.35)]" 
  },
  { 
    id: "cakes", 
    label: "Cakes", 
    icon: Cake, 
    bg: "bg-[#FAB9FA]/15 text-[#FAB9FA] border border-[#FAB9FA]/30",
    activeRing: "ring-2 ring-[#FAB9FA] shadow-[0_0_20px_rgba(250,185,250,0.35)]" 
  },
  { 
    id: "photo", 
    label: "Photo & video", 
    icon: Camera, 
    bg: "bg-white/[0.08] text-white/80 border border-white/20",
    activeRing: "ring-2 ring-white shadow-[0_0_20px_rgba(255,255,255,0.35)]" 
  },
] as const;

export const CATALOG_ITEMS: ItemOffer[] = [
  // 1. BUFFET & LIVE COUNTERS
  {
    id: "buffet-1",
    category: "buffet",
    title: "Classic buffet",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹650 / plate",
    numericPrice: 650,
    unitText: "/ plate",
    image: "/catalog/food-buffet-chafing.jpg",
    caption: "Photo: Classic buffet",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "25 guests · Veg: Standard + ₹50/add'l plate",
    description: "Brass chafing-dish buffet with starters, mains and dessert, served by our staff.",
    features: ["Service staff", "Setup and cleanup", "Brass chafing dishes"],
    gallery: [
      { label: "Angle 2", image: "/catalog/food-live-chaat.jpg", caption: "Photo: Live counter setup" },
      { label: "Close-up", image: "/catalog/dish-dal-makhani.jpg", caption: "Photo: Dal Amritsari close-up" },
      { label: "At a party", image: "/hero_general.jpg", caption: "Photo: At a party - live guest service" },
    ],
    guestLabel: "Guests",
    guestOptions: ["25", "50", "75", "100+"],
    variantLabel: "Menu",
    variantOptions: ["Veg", "Veg + non-veg"],
  },
  {
    id: "buffet-2",
    category: "buffet",
    title: "Live street-chaat counter",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹350 / plate",
    numericPrice: 350,
    unitText: "/ plate",
    image: "/catalog/food-live-chaat.jpg",
    caption: "Photo: Live street-chaat counter",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Live Golgappa, Sev Puri & Tikki counter",
  },
  {
    id: "buffet-3",
    category: "buffet",
    title: "Live chef counter",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹450 / plate",
    numericPrice: 450,
    unitText: "/ plate",
    image: "/catalog/pan-asian-box-live-chef.jpg",
    caption: "Photo: Live chef counter",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Fresh Wok tossed noodles & sizzlers",
  },
  {
    id: "buffet-4",
    category: "buffet",
    title: "Dessert station",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹250 / plate",
    numericPrice: 250,
    unitText: "/ plate",
    image: "/catalog/food-dessert-station.jpg",
    caption: "Photo: Dessert station",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Gulab jamun, mini cheesecakes & brownie jars",
  },
  {
    id: "buffet-5",
    category: "buffet",
    title: "North Delicacy buffet",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹599 / plate",
    numericPrice: 599,
    unitText: "/ plate",
    image: "/catalog/buffet-north-delicacy.jpg",
    caption: "Photo: North Delicacy buffet",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Dal Makhani, Paneer Tikka Masala, Naans & Pulao",
  },
  {
    id: "buffet-6",
    category: "buffet",
    title: "Punjabi Pitara buffet",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹649 / plate",
    numericPrice: 649,
    unitText: "/ plate",
    image: "/catalog/buffet-punjabi-pitara.jpg",
    caption: "Photo: Punjabi Pitara buffet",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Pindi Chole, Shahi Paneer, Garlic Naan & Moong Dal Halwa",
  },
  {
    id: "buffet-7",
    category: "buffet",
    title: "Southern Soul buffet",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹549 / plate",
    numericPrice: 549,
    unitText: "/ plate",
    image: "/catalog/buffet-southern-soul.jpg",
    caption: "Photo: Southern Soul buffet",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Ghee Rice, Malabar Parotta, Veg Kurma & Payasam",
  },
  {
    id: "buffet-8",
    category: "buffet",
    title: "Indo-Chinese feast buffet",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹499 / plate",
    numericPrice: 499,
    unitText: "/ plate",
    image: "/catalog/buffet-indo-chinese-veg.jpg",
    caption: "Photo: Indo-Chinese feast buffet",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Chilli Paneer, Veg Hakka Noodles, Manchurian & Spring Rolls",
  },
  {
    id: "buffet-9",
    category: "buffet",
    title: "Kids Birthday party buffet",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹449 / plate",
    numericPrice: 449,
    unitText: "/ plate",
    image: "/catalog/buffet-kids-birthday.jpg",
    caption: "Photo: Kids Birthday party buffet",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Mini Veg Burgers, French Fries, Crispy Corn & Cupcakes",
  },
  {
    id: "buffet-10",
    category: "buffet",
    title: "Live pasta & Italian station",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹399 / plate",
    numericPrice: 399,
    unitText: "/ plate",
    image: "/catalog/service-the-vibe-box-live.jpg",
    caption: "Photo: Live pasta & Italian station",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Custom Penne & Fusilli tossed in Alfredo, Arrabbiata & Pesto",
  },
  {
    id: "buffet-11",
    category: "buffet",
    title: "Rooftop BBQ & grill counter",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹520 / plate",
    numericPrice: 520,
    unitText: "/ plate",
    image: "/catalog/buffet-weekend-special-rooftop.jpg",
    caption: "Photo: Rooftop BBQ & grill counter",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Charcoal Paneer Tikka, Mushroom Skewers & Grilled Veggies",
  },
  {
    id: "buffet-12",
    category: "buffet",
    title: "Continental celebration buffet",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹575 / plate",
    numericPrice: 575,
    unitText: "/ plate",
    image: "/catalog/buffet-indo-continental-veg.jpg",
    caption: "Photo: Continental celebration buffet",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Herb Roasted Baby Potatoes, Veg Au Gratin & Garlic Bread",
  },
  {
    id: "buffet-13",
    category: "buffet",
    title: "Royal Grand buffet spread",
    vendor: "by The Vibe House Kitchen",
    tagType: "kitchen",
    tagLabel: "OUR KITCHEN",
    priceText: "from ₹799 / plate",
    numericPrice: 799,
    unitText: "/ plate",
    image: "/hero-carousel/catering.jpg",
    caption: "Photo: Royal Grand buffet spread",
    bgTint: "rgba(255,140,95,0.08)",
    customisationNote: "Luxury multi-course spread with brass chafers, 3 starters, 4 mains & 2 desserts",
  },

  // 2. DÉCOR (Updated with partner decor catalog names & sheet starting prices)
  {
    id: "decor-1",
    category: "decor",
    title: "Modern Decoratives",
    vendor: "Minimalist Pastel & Organic Arches",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹1,500",
    numericPrice: 1500,
    image: "/catalog/decor-banquet-dining.jpg",
    caption: "Photo: Modern Decoratives",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Basic decor from ₹1,500 · Premium packages ₹7,000 to ₹20,000",
  },
  {
    id: "decor-2",
    category: "decor",
    title: "BM EVENTS",
    vendor: "Luxury Reception & Stage Decor",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹4,000",
    numericPrice: 4000,
    image: "/hero-carousel/stage-decor.jpg",
    caption: "Photo: BM EVENTS",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Basic decor from ₹4,000 · Premium packages up to ₹20,000",
  },
  {
    id: "decor-3",
    category: "decor",
    title: "PartyPop Store & Decor",
    vendor: "Custom Props, Cutouts & Neon",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,000",
    numericPrice: 3000,
    image: "/gallery/gdrive_event_6.jpg",
    caption: "Photo: PartyPop Store & Decor",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Basic decor from ₹3,000 · Premium packages start at ₹5,500",
  },
  {
    id: "decor-4",
    category: "decor",
    title: "MS Flower Decorations",
    vendor: "Fresh Exotic Florals & Garlands",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,500",
    numericPrice: 3500,
    image: "/hero-carousel/celebration.jpg",
    caption: "Photo: MS Flower Decorations",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Basic decoration from ₹3,500 · Premium florals start at ₹7,500",
  },
  {
    id: "decor-5",
    category: "decor",
    title: "Ease My Party",
    vendor: "Hassle-Free Home Celebration Setups",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹4,800",
    numericPrice: 4800,
    image: "/catalog/decor-balloon-arch.jpg",
    caption: "Photo: Ease My Party",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Living room & terrace birthday decor completed in 90 minutes",
  },
  {
    id: "decor-6",
    category: "decor",
    title: "Crazy Party Store",
    vendor: "Vibrant Balloon Bunches & Fun Themes",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,000",
    numericPrice: 3000,
    image: "/gallery/chat_balloon_arch.jpg",
    caption: "Photo: Crazy Party Store",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Basic decor from ₹3,000 · Premium packages start at ₹5,500",
  },
  {
    id: "decor-7",
    category: "decor",
    title: "Real Decorations",
    vendor: "Grand Traditional & Contemporary Concepts",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,000",
    numericPrice: 3000,
    image: "/catalog/decor-shimmer-stage.jpg",
    caption: "Photo: Real Decorations",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Basic decor from ₹3,000 · Premium packages start at ₹6,000",
  },
  {
    id: "decor-8",
    category: "decor",
    title: "Footsypop Events",
    vendor: "Bespoke Kids & Milestone Birthday Themes",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹5,500",
    numericPrice: 5500,
    image: "/catalog/decor-theme-aviator.jpg",
    caption: "Photo: Footsypop Events",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Character cutouts, balloon pillars & customized name boards",
  },
  {
    id: "decor-9",
    category: "decor",
    title: "VG Events Balloon decoration in Bangalore",
    vendor: "Signature Balloon Rings & Canopy Styling",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,999",
    numericPrice: 3999,
    image: "/gallery/gdrive_event_7.jpg",
    caption: "Photo: VG Events",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Circular ring setup with chrome & pastel balloons and warm fairy lights",
  },
  {
    id: "decor-10",
    category: "decor",
    title: "Party Partners Events",
    vendor: "Complete Theme Experiences & Stages",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹4,000",
    numericPrice: 4000,
    image: "/gallery/chat_stage_one.jpg",
    caption: "Photo: Party Partners Events",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Basic decor from ₹4,000 · Premium packages start at ₹7,000",
  },
  {
    id: "decor-11",
    category: "decor",
    title: "Seven Dreams Party",
    vendor: "Dreamy Fairy Light & Canopy Ambiance",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹5,800",
    numericPrice: 5800,
    image: "/gallery/chat_fairy_welcome.jpg",
    caption: "Photo: Seven Dreams Party",
    bgTint: "rgba(200,160,255,0.08)",
    customisationNote: "Fairy entrance easel with pastel balloons and ambient floor lighting",
  },

  // 3. CAKES (Updated with partner cake vendor names & 2kg starting prices)
  {
    id: "cake-1",
    category: "cakes",
    title: "Customized Designer Cakes Bangalore",
    vendor: "Bespoke 3D Sculpted & Fondant Tiered Cakes",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,000 (for 2kg)",
    numericPrice: 3000,
    unitText: "for 2kg",
    image: "/catalog/cake-customized-girls-2.jpg",
    caption: "Photo: Customized Designer Cakes",
    bgTint: "rgba(250,185,250,0.08)",
    customisationNote: "Price is for 2kg (starts from ₹1,500/kg) · Custom themes, character figurines & eggless options available",
    gallery: [
      { label: "Jungle Animals", image: "/catalog/cake-customized-cars.jpg", caption: "Multi-Tier Jungle Animals & Cupcakes" },
      { label: "Vintage Bow", image: "/catalog/cake-customized-vintage-bow.jpg", caption: "2-Tier Coquette Bow Celebration Cake" },
      { label: "Floral Garden", image: "/catalog/cake-customized-floral.jpg", caption: "Handmade Floral Garden Cake" },
      { label: "Spider-Man 3D", image: "/catalog/cake-customized-spiderman.jpg", caption: "3D Spider-Man Figurine Cake" },
      { label: "Manchester 3D", image: "/catalog/cake-customized-soccer.jpg", caption: "Manchester United 3D Figurine Cake" },
      { label: "Mermaid Wave", image: "/catalog/cake-customized-mermaid.jpg", caption: "Ocean Whale & Mermaid Tail Wave Cake" },
      { label: "Princess Tiara", image: "/catalog/cake-customized-princess.jpg", caption: "Royal Princess Tiara Cake" },
      { label: "Pastel Butterfly", image: "/catalog/cake-customized-butterfly.jpg", caption: "Whimsical Pastel Butterfly Cake" },
      { label: "Fantasy Castle", image: "/catalog/cake-customized-castle.jpg", caption: "Fairytale Castle Tiered Cake" },
      { label: "Jungle Safari", image: "/catalog/cake-customized-safari.jpg", caption: "Jungle Safari Wildlife Cake" },
      { label: "Cosmic Space", image: "/catalog/cake-customized-space.jpg", caption: "Cosmic Astronaut Space Theme Cake" },
      { label: "Luxury Gold", image: "/catalog/cake-customized-gold-leaf.jpg", caption: "Modern Gold Leaf Textured Tier Cake" },
    ],
  },
  {
    id: "cake-2",
    category: "cakes",
    title: "Cake-O-logy",
    vendor: "Artisanal Buttercream & Tiered Celebration Cakes",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹2,400 (for 2kg)",
    numericPrice: 2400,
    unitText: "for 2kg",
    image: "/catalog/cake-cakeology-main.jpg",
    caption: "Photo: Cake-O-logy",
    bgTint: "rgba(250,185,250,0.08)",
    customisationNote: "Price is for 2kg (starts from ₹1,200/kg) · Floral buttercream, red velvet, Belgian truffle & custom themed tiers",
    gallery: [
      { label: "Signature Tier", image: "/catalog/cake-cakeology-main.jpg", caption: "Cake-O-logy Signature Celebration Tier" },
      { label: "Superhero Action", image: "/catalog/cake-cakeology-boy-1.jpg", caption: "Boys Superhero & Action Theme Cake" },
      { label: "Character Magic", image: "/catalog/cake-cakeology-boy-2.jpg", caption: "Cartoon & Animation Character Cake" },
      { label: "Jungle Safari", image: "/catalog/cake-cakeology-boy-3.jpg", caption: "Safari Wildlife & Animal Figures" },
      { label: "Sports Edition", image: "/catalog/cake-cakeology-boy-4.jpg", caption: "Automobile & Sports Themed Cake" },
      { label: "Princess Castle", image: "/catalog/cake-cakeology-girl-1.jpg", caption: "Fairytale Princess Castle Cake" },
      { label: "Pastel Florals", image: "/catalog/cake-cakeology-girl-2.jpg", caption: "Delicate Pastel Floral Buttercream" },
      { label: "Butterfly Dream", image: "/catalog/cake-cakeology-girl-3.jpg", caption: "Whimsical Butterfly & Blossom Cake" },
      { label: "Enchanted Tier", image: "/catalog/cake-cakeology-girl-4.jpg", caption: "Enchanted Fantasy Wonderland Cake" },
      { label: "Luxury Gold", image: "/catalog/cake-cakeology-common-1.jpg", caption: "Gold Accented Multi-Tier Luxury Cake" },
      { label: "Artisan Texture", image: "/catalog/cake-cakeology-common-2.jpg", caption: "Textured Semi-Naked Celebration Cake" },
      { label: "Modern Minimal", image: "/catalog/cake-cakeology-common-3.jpg", caption: "Modern Minimalist Buttercream Cake" },
      { label: "Chocolate Crown", image: "/catalog/cake-cakeology-common-4.jpg", caption: "Decadent Drip Chocolate Crown Cake" },
    ],
  },
  {
    id: "cake-3",
    category: "cakes",
    title: "La Vanilla by Chef Anjana",
    vendor: "Gourmet French Gateaux & Belgian Chocolate Creations",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹6,000 (for 2kg)",
    numericPrice: 6000,
    unitText: "for 2kg",
    image: "/catalog/cake-lavanilla-common-1.jpg",
    caption: "Photo: La Vanilla by Chef Anjana",
    bgTint: "rgba(250,185,250,0.08)",
    customisationNote: "Price is for 2kg (starts from ₹3,000/kg) · French gateaux, artisanal Belgian truffle & bespoke tier designs",
    gallery: [
      { label: "Ivory Floral & Gold", image: "/catalog/cake-lavanilla-common-1.jpg", caption: "Ivory Ribbed Floral & Gold Leaf Celebration Cake" },
      { label: "Red Roses Cascade", image: "/catalog/cake-lavanilla-common-2.jpg", caption: "Embossed 2-Tier Red Roses Anniversary Cake" },
      { label: "Bride To Be Butterfly", image: "/catalog/cake-lavanilla-common-3.jpg", caption: "Pink Butterfly 2-Tier Bride-to-Be Cake" },
      { label: "Sonic Adventure", image: "/catalog/cake-lavanilla-boy-1.jpg", caption: "Sonic The Hedgehog Theme Celebration Cake" },
      { label: "K-Pop Stencil", image: "/catalog/cake-lavanilla-boy-2.jpg", caption: "BTS Jimin Stencil Floral Buttercream Cake" },
      { label: "Chocolate Truffle", image: "/catalog/cake-lavanilla-girl-1.jpg", caption: "Decadent Loaded Belgian Chocolate & Brownie Tower" },
      { label: "Pink Coral Ombré", image: "/catalog/cake-lavanilla-girl-2.jpg", caption: "Pink Ombré Tier with Cascading Roses & Pearls" },
      { label: "K-Pop Disco Glam", image: "/catalog/cake-lavanilla-girl-3.jpg", caption: "2-Tier K-Pop Disco Glam Celebration Cake" },
    ],
  },
  {
    id: "cake-4",
    category: "cakes",
    title: "Cake by Ipsita (Home Baker)",
    vendor: "Fresh Handcrafted Homestyle Bakes & Fruit Tiers",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹2,400 (for 2kg)",
    numericPrice: 2400,
    unitText: "for 2kg",
    image: "/catalog/cake-ipsita-common-1.jpg",
    caption: "Photo: Cake by Ipsita",
    bgTint: "rgba(250,185,250,0.08)",
    customisationNote: "Price is for 2kg (starts from ₹1,200/kg) · Fresh seasonal fruit gateaux, Ferrero Rocher & themed tiered bakes",
    gallery: [
      { label: "Exotic Fruit Gateau", image: "/catalog/cake-ipsita-common-1.jpg", caption: "Fresh Exotic Fruit Celebration Gateau" },
      { label: "Ferrero Rocher Drip", image: "/catalog/cake-ipsita-common-2.jpg", caption: "Decadent Ferrero Rocher & KitKat Drip Cake" },
      { label: "Lavender Floral", image: "/catalog/cake-ipsita-common-3.jpg", caption: "Lavender Textured Rosette & Gold Leaf Cake" },
      { label: "Baby 1st Birthday", image: "/catalog/cake-ipsita-boy-1.jpg", caption: "1st Birthday Little Boy & Picket Fence Theme" },
      { label: "Lion King 2-Tier", image: "/catalog/cake-ipsita-boy-3.jpg", caption: "Lion King Simba 2-Tier Birthday Cake" },
      { label: "Vegas Casino Tier", image: "/catalog/cake-ipsita-boy-4.jpg", caption: "Vegas Casino Poker & Dice 2-Tier Cake" },
      { label: "Pistachio Butterfly", image: "/catalog/cake-ipsita-girl-1.jpg", caption: "Pistachio Ombré Butterfly & Pearl Cake" },
      { label: "Pink Palette Knife", image: "/catalog/cake-ipsita-girl-2.jpg", caption: "Pink Palette-Knife Gold Edged Butterfly Cake" },
      { label: "Princess Tiara", image: "/catalog/cake-ipsita-girl-3.jpg", caption: "Custom Princess Theme Celebration Cake" },
      { label: "Artisan Bakes", image: "/catalog/cake-ipsita-common-4.jpg", caption: "Handcrafted Artisan Homestyle Cake" },
      { label: "Pastel Blossom", image: "/catalog/cake-ipsita-common-5.jpg", caption: "Delicate Pastel Buttercream Blossom Cake" },
      { label: "Celebration Tier", image: "/catalog/cake-ipsita-common-6.jpg", caption: "Grand Multi-Tier Celebration Cake" },
    ],
  },
  {
    id: "cake-5",
    category: "cakes",
    title: "Cakes All The Way",
    vendor: "Interactive Pull-Me-Up, Comic & Pinata Cakes",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,200 (for 2kg)",
    numericPrice: 3200,
    unitText: "for 2kg",
    image: "/hero-carousel/animal-train-cake.jpg",
    caption: "Photo: Cakes All The Way",
    bgTint: "rgba(250,185,250,0.08)",
    customisationNote: "Price is for 2kg (starts from ₹1,600/kg) · Hammer pinata surprises, fault-line textures & custom cake toppers",
  },
  {
    id: "cake-6",
    category: "cakes",
    title: "Cakeday",
    vendor: "Whimsical Birthday Delights & Pastel Tier Sets",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹3,000 (for 2kg)",
    numericPrice: 3000,
    unitText: "for 2kg",
    image: "/catalog/cake-cakeday-main.jpg",
    caption: "Photo: Cakeday",
    bgTint: "rgba(250,185,250,0.08)",
    customisationNote: "Price is for 2kg (starts from ₹1,500/kg) · 100% palm-oil free, zero fondant, baked from scratch for every celebration",
    gallery: [
      { label: "Floral Celebration", image: "/catalog/cake-cakeday-main.jpg", caption: "Pink Buttercream Fresh Rose & Daisy Celebration Cake" },
      { label: "60th Milestone Tier", image: "/catalog/cake-cakeday-milestone-60.jpg", caption: "2-Tier Rose Gold & Floral 60th Milestone Birthday Cake" },
      { label: "Spider-Man 2-Tier", image: "/catalog/cake-cakeday-spiderman.jpg", caption: "Spider-Man Web Piped 2-Tier Superhero Cake" },
      { label: "Cosmic Space Rocket", image: "/catalog/cake-cakeday-space.jpg", caption: "Astronaut & Planetary Rocket 2-Tier Chocolate Cake" },
      { label: "Rainbow Unicorn", image: "/catalog/cake-cakeday-unicorn.jpg", caption: "Pastel Ombré Winged Unicorn Rainbow Birthday Cake" },
      { label: "1st Birthday Safari", image: "/catalog/cake-cakeday-safari.jpg", caption: "Safari Wildlife Friends & Balloon 1st Birthday Cake" },
      { label: "Masha & The Bear", image: "/catalog/cake-cakeday-masha.jpg", caption: "Woodland Forest Cottage Masha & The Bear Cake" },
      { label: "KitKat Gems Cascade", image: "/catalog/cake-cakeday-gems-kitkat.jpg", caption: "Paw Patrol KitKat & Overflowing Gems Cascade Cake" },
      { label: "Royal Purple Wedding", image: "/catalog/cake-cakeday-wedding.jpg", caption: "2-Tier Royal Purple Roses Monogram Wedding Cake" },
      { label: "We're Engaged", image: "/catalog/cake-cakeday-engagement.jpg", caption: "We're Engaged Fresh Roses & Gold Leaf Cake" },
      { label: "Sweet 16 Drip", image: "/catalog/cake-cakeday-sweet16.jpg", caption: "Sweet 16 Loaded Strawberry Chocolate Drip Cake" },
      { label: "Jungle Animals", image: "/catalog/cake-cakeday-jungle.jpg", caption: "Jungle Wildlife Animals Celebration Cake" },
      { label: "Mermaid Fantasy", image: "/catalog/cake-cakeday-mermaid.jpg", caption: "Ocean Mermaid Tail & Pearl Fantasy Cake" },
    ],
  },

  // 4. PHOTO & VIDEO (Updated with partner price range sheet minimums)
  {
    id: "photo-1",
    category: "photo",
    title: "Story Momenta",
    vendor: "Traditional & Candid Event Coverage",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹4,000",
    numericPrice: 4000,
    image: "/catalog/media-candid-photo.jpg",
    caption: "Photo: Story Momenta",
    bgTint: "rgba(255,255,255,0.05)",
    customisationNote: "Traditional photo/video from ₹4,000 · Candid photo/video from ₹10,000",
  },
  {
    id: "photo-2",
    category: "photo",
    title: "Weddzee Photography",
    vendor: "Candid, Cinematic & Traditional Shoots",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹7,000",
    numericPrice: 7000,
    image: "/catalog/media-cinematic-video.jpg",
    caption: "Photo: Weddzee Photography",
    bgTint: "rgba(255,255,255,0.05)",
    customisationNote: "Traditional photo/video from ₹7,000 · Candid photo/video ₹12,000 · Drone from ₹7,000",
  },
  {
    id: "photo-3",
    category: "photo",
    title: "LumiQ Pictures",
    vendor: "3-Hour Photography & Videography Shoots",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹5,000",
    numericPrice: 5000,
    image: "/catalog/media-viral-reels.jpg",
    caption: "Photo: LumiQ Pictures",
    bgTint: "rgba(255,255,255,0.05)",
    customisationNote: "Photography 3hr shoot from ₹5,000 · Videography 3hr shoot from ₹5,000 (without editing)",
  },
  {
    id: "photo-4",
    category: "photo",
    title: "Shankar Cameraman",
    vendor: "Baby, Birthday, Family & Event Shoots",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹4,000",
    numericPrice: 4000,
    image: "/hero_general.jpg",
    caption: "Photo: Shankar Cameraman",
    bgTint: "rgba(255,255,255,0.05)",
    customisationNote: "Baby shoot from ₹4,000 · Family & birthdays from ₹4,500–₹6,000 · Corporate from ₹8,000",
  },
  {
    id: "photo-5",
    category: "photo",
    title: "Photocrew Pictures",
    vendor: "Complete Birthday Packages (Photo + Video Team)",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹19,999",
    numericPrice: 19999,
    image: "/hero.jpg",
    caption: "Photo: Photocrew Pictures",
    bgTint: "rgba(255,255,255,0.05)",
    customisationNote: "Package 1 (1 Photographer + 1 Videographer + HD Album + Free Frame) from ₹19,999",
  },
  {
    id: "photo-6",
    category: "photo",
    title: "Cherish photography",
    vendor: "4-Crew Team (2 Photographers + 2 Videographers)",
    tagType: "customisable",
    tagLabel: "CUSTOMISABLE",
    priceText: "from ₹25,000",
    numericPrice: 25000,
    image: "/housewarming.jpg",
    caption: "Photo: Cherish photography",
    bgTint: "rgba(255,255,255,0.05)",
    customisationNote: "2 Photographers + 2 Videographers + Premium Album from ₹25,000 · Cinematic shoot ₹35,000",
  },

];

export const SECTION_META = [
  {
    id: "buffet",
    title: "Food & live counters",
    subtitle: "From our own kitchen · service staff and cleanup included",
    accentColor: "text-[#FF8C5F]",
  },
  {
    id: "decor",
    title: "Décor",
    subtitle: "Setup 3-4 hours before every vibe and chilling after",
    accentColor: "text-[#C8A0FF]",
  },
  {
    id: "cakes",
    title: "Cakes",
    subtitle: "Delivered 30 mins before the party",
    accentColor: "text-[#FAB9FA]",
  },
  {
    id: "photo",
    title: "Photo & video",
    subtitle: "Candid coverage of your party",
    accentColor: "text-white/80",
  },
];

export function getItemModalDetails(item: ItemOffer) {
  // Features
  let features = item.features;
  if (!features || features.length === 0) {
    if (item.category === "buffet") {
      features = ["Service staff", "Setup and cleanup", "Brass chafing dishes"];
    } else if (item.category === "decor") {
      features = ["Setup 3-4h prior", "Custom color palette", "Tear-down included"];
    } else if (item.category === "cakes") {
      features = ["Eggless available", "Temperature controlled", "Custom cake topper"];
    } else if (item.category === "photo") {
      features = ["150+ graded shots", "High-res raw files", "Online delivery in 48h"];
    } else {
      features = ["Individually packed", "Personalized tags", "Eco-friendly options"];
    }
  }

  // Description
  let description = item.description;
  if (!description) {
    if (item.category === "buffet") {
      description = item.customisationNote
        ? `Brass chafing-dish buffet featuring ${item.title.toLowerCase()} curated by our master chefs. Includes full service staff, warmers, cutlery, and clean-up.`
        : "Brass chafing-dish buffet with starters, mains and dessert, served hot by our staff.";
    } else if (item.category === "decor") {
      description = item.customisationNote
        ? `${item.customisationNote}. Complete setup done 3-4 hours prior to the party by ${item.title}.`
        : `Premium bespoke event styling with backdrop arches, ambient illumination, and curated party elements by ${item.title}.`;
    } else if (item.category === "cakes") {
      description = item.customisationNote
        ? `Freshly baked celebration cake with ${item.customisationNote}. Baked fresh and delivered 30 minutes before your party.`
        : `Artisanal multi-tiered party cake handcrafted fresh with premium imported chocolate and fruit compotes by ${item.title}.`;
    } else if (item.category === "photo") {
      description = item.customisationNote
        ? `Professional party coverage: ${item.customisationNote}. Captures raw emotion, candid guest laughter, and all milestone moments.`
        : `Experienced candid photography and videography team capturing timeless memories throughout your celebration.`;
    } else {
      description = item.customisationNote
        ? `Curated guest hampers: ${item.customisationNote}. Ready to distribute to party guests.`
        : `Handpicked return gifts and celebration favor boxes, individually packaged with custom guest tags.`;
    }
  }

  // Gallery angles (3 angles)
  let gallery = item.gallery;
  if (!gallery || gallery.length === 0) {
    if (item.category === "buffet") {
      gallery = [
        { label: "Angle 2", image: "/catalog/food-live-chaat.jpg", caption: "Photo: Live counter setup" },
        { label: "Close-up", image: "/catalog/dish-dal-makhani.jpg", caption: "Photo: Dal Amritsari close-up" },
        { label: "At a party", image: "/hero_general.jpg", caption: "Photo: Guests enjoying the spread" },
      ];
    } else if (item.category === "decor") {
      gallery = [
        { label: "Angle 2", image: "/gallery/chat_balloon_arch.jpg", caption: "Photo: Balloon arch detail" },
        { label: "Close-up", image: "/gallery/chat_fairy_welcome.jpg", caption: "Photo: Welcome easel close-up" },
        { label: "At a party", image: "/hero.jpg", caption: "Photo: Party atmosphere with decor" },
      ];
    } else if (item.category === "cakes") {
      gallery = [
        { label: "Angle 2", image: "/catalog/cake-fairytale-castle.jpg", caption: "Photo: Tiered architecture" },
        { label: "Close-up", image: "/catalog/cake-chocolate-truffle.jpg", caption: "Photo: Rich chocolate ganache" },
        { label: "At a party", image: "/catalog/cake-safari-train.jpg", caption: "Photo: Cake cutting moment" },
      ];
    } else if (item.category === "photo") {
      gallery = [
        { label: "Angle 2", image: "/catalog/media-cinematic-video.jpg", caption: "Photo: 4K gimbal videography" },
        { label: "Close-up", image: "/catalog/media-viral-reels.jpg", caption: "Photo: Social media reel capture" },
        { label: "At a party", image: "/housewarming.jpg", caption: "Photo: Golden hour celebration" },
      ];
    } else {
      gallery = [
        { label: "Angle 2", image: "/catalog/gift-eco-plant-kit.jpg", caption: "Photo: Eco planter favors" },
        { label: "Close-up", image: "/catalog/gift-luxury-hamper.jpg", caption: "Photo: Hamper packaging" },
        { label: "At a party", image: "/catalog/gift-kids-goodie-box.jpg", caption: "Photo: Kids unboxing favors" },
      ];
    }
  }

  // Guest / Size Options & Label
  const guestLabel =
    item.guestLabel ||
    (item.category === "cakes"
      ? "Weight / Size"
      : item.category === "photo"
      ? "Duration"
      : item.category === "gifts"
      ? "Quantity"
      : "Guests");

  const guestOptions =
    item.guestOptions ||
    (item.category === "cakes"
      ? ["2 kg (Standard)", "2.5 kg", "3 kg", "4 kg+"]
      : item.category === "photo"
      ? ["2 Hours", "3 Hours", "5 Hours", "Full Event"]
      : item.category === "gifts"
      ? ["15 gifts", "30 gifts", "50 gifts", "75+ gifts"]
      : ["25", "50", "75", "100+"]);

  // Variant Options & Label
  const variantLabel =
    item.variantLabel ||
    (item.category === "cakes"
      ? "Dietary"
      : item.category === "buffet"
      ? "Menu"
      : item.category === "decor"
      ? "Theme style"
      : item.category === "photo"
      ? "Package type"
      : "Packaging");

  const variantOptions =
    item.variantOptions ||
    (item.category === "buffet"
      ? ["Veg", "Veg + non-veg"]
      : item.category === "cakes"
      ? ["Eggless", "Regular"]
      : item.category === "decor"
      ? ["Pastel Glow", "Neon Shimmer"]
      : item.category === "photo"
      ? ["Candid Photos", "Photos + Reels"]
      : ["Standard box", "Luxury hamper"]);

  return {
    description,
    features,
    gallery,
    guestLabel,
    guestOptions,
    variantLabel,
    variantOptions,
  };
}

export default function Event360Client() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filterType, setFilterType] = useState<"all" | "price-asc" | "price-desc">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [partyNote, setPartyNote] = useState<string>("");
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);

  // Details Modal State
  const [activeModalItem, setActiveModalItem] = useState<ItemOffer | null>(null);
  const [modalActivePhotoIdx, setModalActivePhotoIdx] = useState<number>(0);
  const [modalGuests, setModalGuests] = useState<string>("50");
  const [modalVariant, setModalVariant] = useState<string>("Veg");
  const [wantsCustomChanges, setWantsCustomChanges] = useState<boolean>(false);
  const [customChangesText, setCustomChangesText] = useState<string>("");
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const openDetailsModal = (item: ItemOffer) => {
    const details = getItemModalDetails(item);
    setActiveModalItem(item);
    setModalActivePhotoIdx(0);
    setIsLightboxOpen(false);
    setModalGuests(
      item.category === "cakes"
        ? details.guestOptions[0]
        : details.guestOptions[1] || details.guestOptions[0]
    );
    setModalVariant(details.variantOptions[0]);
    setWantsCustomChanges(false);
    setCustomChangesText("");
  };

  const closeDetailsModal = () => {
    setIsLightboxOpen(false);
    setActiveModalItem(null);
  };

  // Close modal/lightbox on Escape key, Left/Right navigation, & manage scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
        } else if (activeModalItem) {
          closeDetailsModal();
        }
      }
      if (isLightboxOpen && activeModalItem) {
        const details = getItemModalDetails(activeModalItem);
        const total = 1 + details.gallery.length;
        if (e.key === "ArrowLeft") {
          setModalActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : total - 1));
        } else if (e.key === "ArrowRight") {
          setModalActivePhotoIdx((prev) => (prev < total - 1 ? prev + 1 : 0));
        }
      }
    };
    if (activeModalItem || isLightboxOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [activeModalItem, isLightboxOpen]);

  // Cart state initialized empty by default
  const [cartItemIds, setCartItemIds] = useState<string[]>([]);

  // Toggle item add / remove
  const toggleCartItem = (id: string) => {
    setCartItemIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const removeCartItem = (id: string) => {
    setCartItemIds((prev) => prev.filter((i) => i !== id));
  };

  // Selected cart items list
  const cartItems = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => cartItemIds.includes(item.id));
  }, [cartItemIds]);

  // Subtotal calculation
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.numericPrice, 0);
  }, [cartItems]);

  const customRequestsCount = useMemo(() => {
    return cartItems.filter((i) => i.tagType === "customisable" || i.tagType === "kitchen").length;
  }, [cartItems]);

  // Filtered and sorted items based on category, filterType, and search
  const filteredCatalog = useMemo(() => {
    let items = CATALOG_ITEMS.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesVendor = item.vendor.toLowerCase().includes(q);
        const matchesCat = item.category.toLowerCase().includes(q);
        return matchesTitle || matchesVendor || matchesCat;
      }
      return true;
    });

    // Sorting by price
    if (filterType === "price-asc") {
      items = [...items].sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (filterType === "price-desc") {
      items = [...items].sort((a, b) => b.numericPrice - a.numericPrice);
    }

    return items;
  }, [selectedCategory, filterType, searchQuery]);

  // Smooth scroll to category
  const scrollToCategory = (catId: string) => {
    setSelectedCategory(catId);
    if (catId === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const elem = document.getElementById(`section-${catId}`);
    if (elem) {
      const topOffset = elem.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  // WhatsApp order dispatch
  const handleRequestQuote = () => {
    if (cartItems.length === 0) return;

    let message = `*Hello The Vibe House! I want to request a quote for Event360:*

`;
    message += `📋 *Selected Offerings (${cartItems.length} items):*
`;

    cartItems.forEach((item, idx) => {
      const tagSuffix = item.tagType !== "customisable" && item.tagLabel ? ` (${item.tagLabel})` : "";
      message += `${idx + 1}. *${item.title}*${tagSuffix}
`;
      message += `   - Vendor: ${item.vendor}
`;
      message += `   - Price: ${item.priceText}
`;
      if (item.customisationNote) {
        message += `   - Specs: ${item.customisationNote}
`;
      }
    });

    message += `
💰 *Estimated Base Total:* ₹${subtotal.toLocaleString("en-IN")}
`;
    message += `⏳ *Custom Requests:* ${customRequestsCount} item(s) pending final quote
`;

    if (partyNote.trim()) {
      message += `
📝 *Additional Notes / Date & Location:*
${partyNote.trim()}
`;
    }

    message += `
_Please send me the itemised quotation and confirm team availability for Bangalore._`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0F0F12] text-white font-sans antialiased selection:bg-brand-perk selection:text-[#0F0F12] relative overflow-hidden">
      {/* Ambient background glows matching The Vibe House */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-brand-perk/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-96 right-10 w-[450px] h-[400px] bg-brand-purple/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[1600px] left-10 w-[500px] h-[400px] bg-brand-cyan/10 rounded-full blur-[160px] pointer-events-none" />

      {/* 1. TOP HEADER & SEARCH BAR */}
      <header className="sticky top-0 z-40 bg-[#141419]/90 backdrop-blur-md border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-0 sm:h-20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
          {/* Top row on mobile / Left group on desktop */}
          <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-4 shrink-0">
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full overflow-hidden border border-white/20 flex items-center justify-center bg-white shadow-[0_0_12px_rgba(255,255,255,0.15)] group-hover:scale-105 transition-transform shrink-0">
                <img
                  src="/logo-light-mode.png"
                  alt="The Vibe House Logo"
                  className="w-[120%] h-[120%] object-cover"
                />
              </div>
              <span className="font-black text-sm sm:text-xl tracking-tight text-white group-hover:text-brand-perk transition-colors">
                THE VIBE HOUSE
              </span>
            </Link>

            {/* Party Cart Trigger & Theme Toggle on mobile */}
            <div className="sm:hidden flex items-center gap-1.5 shrink-0">
              <ThemeToggle variant="icon" className="w-8 h-8" />
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="flex items-center gap-1 bg-brand-perk text-[#14140F] px-2.5 py-1 rounded-full font-black text-xs shadow-[0_0_15px_rgba(190,255,80,0.3)] active:scale-95 transition-all"
              >
                <span>Cart</span>
                <span>·</span>
                <span>{cartItems.length}</span>
              </button>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="w-full sm:flex-1 sm:max-w-xl relative">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, décor themes, food..."
                className="w-full pl-10 pr-9 py-2 sm:py-2.5 bg-white/[0.04] hover:bg-white/[0.06] focus:bg-white/[0.08] border border-white/10 rounded-full text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-brand-perk/40 focus:border-brand-perk transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Party Cart Trigger Button & Theme Toggle (Desktop sm+ only) */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <ThemeToggle variant="pill" />
            <button
              onClick={() => {
                const elem = document.getElementById("party-cart-sidebar");
                if (elem) elem.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex items-center gap-2 bg-brand-perk hover:bg-[#aef53d] text-[#14140F] px-5 py-2.5 rounded-full font-black text-sm shadow-[0_0_20px_rgba(190,255,80,0.25)] hover:shadow-[0_0_25px_rgba(190,255,80,0.4)] transition-all active:scale-[0.98]"
            >
              <span>Party cart</span>
              <span className="opacity-70">·</span>
              <span>{cartItems.length}</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 relative z-10">
        {/* Back Link Breadcrumb */}
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-white/50 hover:text-brand-perk transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* 2. HERO HEADER */}
        <section className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-perk/10 border border-brand-perk/30 text-brand-perk font-bold text-xs uppercase tracking-widest mb-3 shadow-[0_0_20px_rgba(190,255,80,0.12)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Vibe House · Event360</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            What are you <span className="text-brand-perk drop-shadow-[0_0_25px_rgba(190,255,80,0.35)]">celebrating?</span>
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
            Sizes and designs are finalised at the later price. Want changes? Add your request and get a custom quote within 2 hours.
          </p>
        </section>

        {/* 3. CIRCULAR CATEGORY NAVIGATION ICONS */}
        <section className="mb-10 -mx-3 px-3 py-4 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-4 sm:gap-6 min-w-max py-2 px-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => scrollToCategory(cat.id)}
                  className="flex flex-col items-center gap-2 group focus:outline-none p-1.5"
                >
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all transform group-hover:scale-105 ${
                      cat.bg
                    } ${
                      isActive
                        ? cat.activeRing
                        : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span
                    className={`text-xs font-semibold tracking-tight transition-colors ${
                      isActive ? "text-white font-black" : "text-white/60 group-hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. SECONDARY FILTER & SORT PILLS */}
        <section className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilterType("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filterType === "all"
                  ? "bg-brand-perk text-[#14140F] shadow-[0_0_15px_rgba(190,255,80,0.3)]"
                  : "bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:border-white/20"
              }`}
            >
              All items
            </button>
            <button
              onClick={() => setFilterType("price-asc")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                filterType === "price-asc"
                  ? "bg-brand-perk text-[#14140F] shadow-[0_0_15px_rgba(190,255,80,0.3)]"
                  : "bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:border-white/20"
              }`}
            >
              <span>Price: Low to High</span>
            </button>
            <button
              onClick={() => setFilterType("price-desc")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                filterType === "price-desc"
                  ? "bg-brand-perk text-[#14140F] shadow-[0_0_15px_rgba(190,255,80,0.3)]"
                  : "bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:border-white/20"
              }`}
            >
              <span>Price: High to Low</span>
            </button>
          </div>

          <p className="text-xs text-white/40 font-normal">
            Prices are orientation and include customisations.
          </p>
        </section>

        {/* 5. TWO-COLUMN LAYOUT: CATALOG (LEFT) & STICKY CART (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: CATEGORY OFFERINGS */}
          <div className="lg:col-span-8 space-y-14">
            {SECTION_META.map((section) => {
              const items = filteredCatalog.filter((item) => item.category === section.id);

              if (items.length === 0) return null;

              return (
                <section
                  key={section.id}
                  id={`section-${section.id}`}
                  className="scroll-mt-24 space-y-5"
                >
                  {/* Category Header with Right aligned Subtitle */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-white/10 pb-2.5">
                    <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                      <span>{section.title}</span>
                    </h2>
                    <span className="text-xs text-white/50 font-normal">
                      {section.subtitle}
                    </span>
                  </div>

                  {/* 3-Column Card Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {items.map((item) => {
                      const isAdded = cartItemIds.includes(item.id);

                      return (
                        <div
                          key={item.id}
                          onClick={() => openDetailsModal(item)}
                          className="flex flex-col group bg-white/[0.03] hover:bg-white/[0.06] rounded-2xl p-3 border border-white/10 hover:border-white/30 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] cursor-pointer"
                        >
                          {/* Card Image Container */}
                          <div
                            className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10"
                            style={{ backgroundColor: item.bgTint }}
                          >
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              unoptimized
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Floating ADD / ADDED Pill Button at bottom-right */}
                            <div className="absolute right-2.5 bottom-2.5 z-10">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCartItem(item.id);
                                }}
                                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg transition-all active:scale-95 ${
                                  isAdded
                                    ? "bg-brand-perk text-[#14140F] font-black shadow-[0_0_15px_rgba(190,255,80,0.4)]"
                                    : "bg-white/90 hover:bg-white text-neutral-950 font-bold border border-white/20 backdrop-blur-md"
                                }`}
                              >
                                {isAdded ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                                    <span>ADDED</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                                    <span>ADD</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Card Meta Text below */}
                          <div className="mt-3 space-y-1">
                            {/* Badge Tag (CUSTOMISABLE tag removed) */}
                            {item.tagType !== "customisable" && (
                              <div className="flex items-center gap-1">
                                {item.tagType === "kitchen" && (
                                  <span className="text-[10px] font-black tracking-wider text-emerald-400 uppercase">
                                    {item.tagLabel}
                                  </span>
                                )}
                                {item.tagType === "fixed" && (
                                  <span className="text-[10px] font-black tracking-wider text-white/50 uppercase">
                                    {item.tagLabel}
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Vendor Name (Enlarged font) */}
                            <h3 className="font-extrabold text-base sm:text-[17px] text-white group-hover:text-brand-perk transition-colors line-clamp-1 leading-snug">
                              {item.title}
                            </h3>

                            {/* Specialty / Vendor description */}
                            <p className="text-xs text-white/50 line-clamp-1">
                              {item.vendor}
                            </p>

                            {/* Price */}
                            <p className="text-xs sm:text-sm font-bold text-brand-perk pt-0.5">
                              {item.priceText}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* RIGHT COLUMN: STICKY PARTY CART & HOW BOOKING WORKS (Desktop >= 1024px) */}
          <div
            id="party-cart-sidebar"
            className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6"
          >
            {/* 1. Party Cart Box */}
            <div className="bg-[#16161B] rounded-2xl border border-white/10 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="font-black text-base text-white tracking-tight">Party cart</h3>
                <span className="text-xs text-brand-perk font-bold">
                  {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
                </span>
              </div>

              {/* Items List */}
              {cartItems.length === 0 ? (
                <div className="py-8 text-center text-white/40 space-y-2">
                  <p className="text-xs font-medium">Your party cart is empty.</p>
                  <p className="text-[11px] text-white/30">
                    Click ADD on any food, cake, or decor item to start building your quote!
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-brand-perk/30 transition-colors shadow-sm"
                    >
                      {/* Thumbnail with category pastel background */}
                      <div
                        className="w-14 h-14 rounded-xl relative overflow-hidden shrink-0 border border-white/15 shadow-sm"
                        style={{ backgroundColor: item.bgTint }}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1.5">
                          <h4 className="font-bold text-xs sm:text-sm text-white truncate">
                            {item.title}
                          </h4>
                          <button
                            onClick={() => removeCartItem(item.id)}
                            className="text-xs text-white/40 hover:text-red-400 transition-colors shrink-0 cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>

                        {/* Specs note */}
                        <p className="text-xs text-white/60 line-clamp-1 mt-0.5 font-medium">
                          {item.customisationNote || item.vendor}
                        </p>

                        {/* Status Note */}
                        <p className="text-[11px] text-amber-400 font-semibold mt-0.5">
                          {item.tagType === "fixed" ? "Fixed price item" : "Custom request · Quote pending"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Price Calculation Summary */}
              {cartItems.length > 0 && (
                <div className="pt-3 border-t border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">Total selected items</span>
                    <span className="font-black text-brand-perk text-sm">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">
                      Custom requests ({customRequestsCount})
                    </span>
                    <span className="font-bold text-white">
                      Quote in 2 hrs
                    </span>
                  </div>

                  {/* Final Quote Button */}
                  <button
                    onClick={() => setIsBookingModalOpen(true)}
                    className="w-full mt-3 bg-brand-perk hover:bg-[#aef53d] text-[#14140F] font-black py-3 px-4 rounded-xl shadow-[0_0_20px_rgba(190,255,80,0.3)] hover:shadow-[0_0_25px_rgba(190,255,80,0.45)] transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-[0.99] cursor-pointer"
                  >
                    <span>Get my final quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {/* Microcopy Guarantee Note */}
                  <p className="text-[10.5px] text-white/40 text-center leading-relaxed px-1 pt-1">
                    No payment now. We confirm availability with our partners and send one itemised quote. Pay 40% to confirm, at least 48 hours before request.
                  </p>
                </div>
              )}
            </div>

            {/* 2. How booking works Box */}
            <div className="bg-[#16161B]/70 rounded-2xl border border-white/10 p-5 space-y-3.5">
              <h3 className="font-black text-xs text-brand-perk uppercase tracking-wider">
                How booking works
              </h3>

              <div className="space-y-3 text-xs text-white/70">
                <div>
                  <span className="font-bold text-white">1. Add to cart.</span> Standard prices + give us your custom ideas.
                </div>
                <div>
                  <span className="font-bold text-white">2. Get your quote.</span> Itemised, within 2 hours, on the app and on WhatsApp.
                </div>
                <div>
                  <span className="font-bold text-white">3. Pay 40% to confirm.</span> Balance after the event.
                </div>
                <div>
                  <span className="font-bold text-white">4. Approve the design.</span> Sketch or mood board for custom cakes and décor.
                </div>
                <div>
                  <span className="font-bold text-white">5. Party day.</span> Track delivery and setup live.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* MOBILE STICKY BOTTOM BAR (Screen < 1024px) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#141419]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 shadow-[0_-4px_25px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              <span>Party cart</span>
              <span className="text-white/40">·</span>
              <span className="text-brand-perk font-black">{cartItems.length} items</span>
            </div>
            <div className="text-xs text-white/60">
              Est. Total: <span className="font-bold text-brand-perk">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <button
            onClick={() => setIsDrawerOpen(true)}
            className="bg-brand-perk hover:bg-[#aef53d] text-[#14140F] px-5 py-2.5 rounded-full font-black text-xs shadow-[0_0_15px_rgba(190,255,80,0.3)] flex items-center gap-1.5 active:scale-95 transition-all"
          >
            <span>View cart & quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER MODAL */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Slide-up sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="relative bg-[#16161B] border-t border-white/10 rounded-t-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl z-10"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div>
                  <h3 className="font-black text-base text-white">Party cart</h3>
                  <p className="text-xs text-white/50">{cartItems.length} items selected</p>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-white/60 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1">
                {/* Cart Items */}
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 p-3 rounded-xl border border-white/10 bg-white/[0.04] shadow-sm"
                    >
                      <div
                        className="w-14 h-14 rounded-xl relative overflow-hidden shrink-0 border border-white/15"
                        style={{ backgroundColor: item.bgTint }}
                      >
                        <Image src={item.image} alt={item.title} fill unoptimized className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-xs sm:text-sm text-white truncate">
                            {item.title}
                          </h4>
                          <button
                            onClick={() => removeCartItem(item.id)}
                            className="text-xs text-white/40 hover:text-red-400 cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                        <p className="text-xs text-white/60 mt-0.5 font-medium line-clamp-1">
                          {item.customisationNote || item.vendor}
                        </p>
                        <p className="text-[11px] text-amber-400 font-semibold mt-0.5">
                          {item.tagType === "fixed" ? "Fixed price item" : "Custom request · Quote pending"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Optional Party Note Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white/80">
                    Add custom instructions or celebration theme (optional):
                  </label>
                  <textarea
                    rows={2}
                    value={partyNote}
                    onChange={(e) => setPartyNote(e.target.value)}
                    placeholder="e.g. 5th birthday party on Dec 12th in Indiranagar, jungle safari theme..."
                    className="w-full text-xs p-3 rounded-xl border border-white/10 bg-white/[0.04] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-brand-perk"
                  />
                </div>

                {/* How booking works */}
                <div className="bg-white/[0.03] rounded-xl p-4 space-y-2 text-xs text-white/70 border border-white/5">
                  <h4 className="font-black text-brand-perk text-xs uppercase tracking-wider">
                    How booking works
                  </h4>
                  <p>1. Add to cart. Standard prices + custom requests.</p>
                  <p>2. Get your quote in 2 hours on WhatsApp.</p>
                  <p>3. Pay 40% advance to confirm booking.</p>
                  <p>4. Approve design & track setup live on party day.</p>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-white/10 bg-[#141419] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>Est. Base Total</span>
                  <span className="text-brand-perk font-black text-sm">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <button
                  onClick={() => {
                    setIsDrawerOpen(false);
                    setIsBookingModalOpen(true);
                  }}
                  className="w-full bg-brand-perk hover:bg-[#aef53d] text-[#14140F] font-black py-3.5 rounded-xl shadow-[0_0_20px_rgba(190,255,80,0.35)] text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Get my final quote</span>
                </button>
                <p className="text-[10.5px] text-white/40 text-center">
                  No immediate payment required. 40% advance on confirmation.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DETAILS POPUP MODAL (Faithfully replicating Image 2 layout & interactive features) */}
      <AnimatePresence>
        {activeModalItem && (() => {
          const details = getItemModalDetails(activeModalItem);
          const activePhoto =
            modalActivePhotoIdx === 0
              ? { image: activeModalItem.image, caption: activeModalItem.caption }
              : details.gallery[modalActivePhotoIdx - 1] || { image: activeModalItem.image, caption: activeModalItem.caption };

          const isAdded = cartItemIds.includes(activeModalItem.id);

          // Calculated tentative price
          let displayedPrice = activeModalItem.numericPrice;
          if (activeModalItem.category === "buffet" && modalVariant.includes("non-veg")) {
            displayedPrice += 150;
          }

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closeDetailsModal}
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
              />

              {/* Modal Dialog */}
              <motion.div
                role="dialog"
                aria-modal="true"
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                className="relative w-full max-w-5xl bg-[#14141B] text-white rounded-3xl border border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden z-10 my-auto"
              >
                {/* Close Button top-right */}
                <button
                  onClick={closeDetailsModal}
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors border border-white/15 text-white/80 hover:text-white"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
                  {/* LEFT COLUMN: Main photo + 3 angle thumbnails (Enlarged) */}
                  <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between bg-white/[0.02] border-b md:border-b-0 md:border-r border-white/10 space-y-4">
                    {/* Featured Main Image (Click to popup) */}
                    <div
                      onClick={() => setIsLightboxOpen(true)}
                      className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black/40 border border-white/10 shadow-inner group cursor-zoom-in"
                      title="Click to view full image popup"
                    >
                      <Image
                        src={activePhoto.image}
                        alt={activeModalItem.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Hover zoom indicator */}
                      <div className="absolute right-3 bottom-3 z-10 bg-black/70 hover:bg-black/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5 text-xs text-white shadow-lg pointer-events-none transition-all group-hover:border-brand-perk/60 group-hover:scale-105">
                        <ZoomIn className="w-3.5 h-3.5 text-brand-perk" />
                        <span className="text-[11px] font-semibold">Click to expand</span>
                      </div>
                    </div>

                    {/* Scrollable Gallery Strip */}
                    <div className="space-y-2 pt-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-white/50 uppercase tracking-wider font-bold flex items-center gap-1.5">
                          <span>Browse Designs & Angles</span>
                          <span className="text-brand-perk/80 text-[10px] font-extrabold">({details.gallery.length} styles)</span>
                        </span>
                        <div className="flex items-center gap-2">
                          {modalActivePhotoIdx !== 0 && (
                            <button
                              onClick={() => setModalActivePhotoIdx(0)}
                              className="text-[10px] text-brand-perk hover:underline font-bold mr-1"
                            >
                              Reset view
                            </button>
                          )}
                          {/* Navigation scroll arrows */}
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                const el = document.getElementById("modal-gallery-strip");
                                if (el) el.scrollBy({ left: -260, behavior: "smooth" });
                              }}
                              className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold transition-colors text-white/80 hover:text-white cursor-pointer"
                              aria-label="Previous designs"
                            >
                              ‹
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const el = document.getElementById("modal-gallery-strip");
                                if (el) el.scrollBy({ left: 260, behavior: "smooth" });
                              }}
                              className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold transition-colors text-white/80 hover:text-white cursor-pointer"
                              aria-label="Next designs"
                            >
                              ›
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Scrollable thumbnail container */}
                      <div
                        id="modal-gallery-strip"
                        className="flex gap-2.5 overflow-x-auto pb-2.5 pt-0.5 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-white/5 snap-x snap-mandatory scroll-smooth"
                      >
                        {details.gallery.map((angle, idx) => {
                          const isSelected = modalActivePhotoIdx === idx + 1;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setModalActivePhotoIdx(idx + 1)}
                              className={`relative flex-shrink-0 w-28 sm:w-32 aspect-[4/3] rounded-xl overflow-hidden border transition-all text-left group cursor-pointer snap-start ${
                                isSelected
                                  ? "border-brand-perk ring-2 ring-brand-perk/50 shadow-[0_0_14px_rgba(190,255,80,0.35)] opacity-100 scale-[1.02]"
                                  : "border-white/15 hover:border-white/40 opacity-70 hover:opacity-100 bg-white/5"
                              }`}
                            >
                              <Image
                                src={angle.image}
                                alt={angle.label}
                                fill
                                unoptimized
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <span className="absolute left-1.5 bottom-1.5 text-[9px] font-bold text-white bg-black/80 backdrop-blur-xs px-1.5 py-0.5 rounded border border-white/10 truncate max-w-[calc(100%-12px)]">
                                {angle.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Details & Action Controls */}
                  <div className="md:col-span-5 p-5 sm:p-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      {/* Header Tag & Title */}
                      <div>
                        {activeModalItem.tagType !== "customisable" && (
                          <span className={`text-[11px] font-black tracking-wider uppercase ${
                            activeModalItem.tagType === "kitchen"
                              ? "text-brand-perk"
                              : "text-white/60"
                          }`}>
                            {activeModalItem.tagLabel}
                          </span>
                        )}
                        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
                          {activeModalItem.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-white/60 font-medium mt-0.5">
                          {activeModalItem.vendor} · Curated partner
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                        {details.description}
                      </p>

                      {/* Feature Pills */}
                      <div className="flex flex-wrap gap-2 pt-0.5">
                        {details.features.map((feat, fIdx) => (
                          <span
                            key={fIdx}
                            className="text-xs px-3 py-1.5 rounded-full bg-white/[0.07] text-white/90 border border-white/15 font-medium"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>

                      {/* Checkbox: I want changes to this design */}
                      <div className={`p-3.5 rounded-2xl border transition-colors space-y-2.5 ${
                        wantsCustomChanges
                          ? "border-brand-perk/40 bg-brand-perk/[0.04]"
                          : "border-white/15 bg-white/[0.03]"
                      }`}>
                        <label className="flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={wantsCustomChanges}
                            onChange={(e) => setWantsCustomChanges(e.target.checked)}
                            className="w-4 h-4 rounded accent-[#BEFF50] cursor-pointer"
                          />
                          <span className="text-xs sm:text-sm font-bold text-white">
                            I want changes to this design
                          </span>
                        </label>
                        {wantsCustomChanges && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <textarea
                              rows={2}
                              value={customChangesText}
                              onChange={(e) => setCustomChangesText(e.target.value)}
                              placeholder="Tell us what you'd like customized (dishes, themes, colors, dietary, timings)..."
                              className="w-full text-xs p-2.5 rounded-xl border border-white/15 bg-white/[0.05] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-brand-perk focus:border-brand-perk/50"
                            />
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="pt-4 border-t border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-[11px] text-white/50 uppercase tracking-wider font-semibold">
                            Tentative price
                          </p>
                          <p className="text-xl sm:text-2xl font-black text-white">
                            ₹{displayedPrice.toLocaleString("en-IN")}{" "}
                            <span className="text-xs text-white/60 font-semibold">{activeModalItem.unitText}</span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            toggleCartItem(activeModalItem.id);
                            if (wantsCustomChanges && customChangesText.trim()) {
                              setPartyNote((prev) =>
                                prev
                                  ? `${prev}\n• ${activeModalItem.title}: ${customChangesText.trim()}`
                                  : `• ${activeModalItem.title}: ${customChangesText.trim()}`
                              );
                            }
                          }}
                          className={`px-6 py-3 rounded-xl font-black text-sm tracking-wide transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                            isAdded
                              ? "bg-white/15 hover:bg-white/20 text-white border border-brand-perk/50 shadow-md"
                              : "bg-brand-perk hover:bg-[#a6e546] text-[#14140F] shadow-[0_0_20px_rgba(190,255,80,0.35)]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4 stroke-[3] text-brand-perk" />
                              <span>Added to cart</span>
                            </>
                          ) : (
                            <>
                              <span>Add to cart</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-[10.5px] text-white/40 leading-normal">
                        Tentative price. Final price depends on customisations, guest count, date and The Vibe House T&C.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* FULLSCREEN IMAGE LIGHTBOX POPUP */}
      <AnimatePresence>
        {isLightboxOpen && activeModalItem && (() => {
          const details = getItemModalDetails(activeModalItem);
          const activePhoto =
            modalActivePhotoIdx === 0
              ? { image: activeModalItem.image, label: activeModalItem.title }
              : details.gallery[modalActivePhotoIdx - 1] || { image: activeModalItem.image, label: activeModalItem.title };
          const totalPhotos = 1 + details.gallery.length;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsLightboxOpen(false)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-3 sm:p-6"
            >
              {/* Top Navigation Bar: Title, Indicator & Close Button */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute top-4 left-4 right-4 z-[110] flex items-center justify-between pointer-events-auto"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-sm font-bold text-white bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                    {activeModalItem.title}
                  </span>
                  {details.gallery.length > 0 && (
                    <span className="text-[11px] text-white/60 font-semibold hidden sm:inline">
                      {modalActivePhotoIdx === 0 ? "Featured Design" : details.gallery[modalActivePhotoIdx - 1]?.label} ({modalActivePhotoIdx + 1} of {totalPhotos})
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setIsLightboxOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-all border border-white/25 text-white cursor-pointer hover:scale-105 shadow-xl"
                  aria-label="Close image popup"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>

              {/* Left Navigation Arrow */}
              {details.gallery.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : totalPhotos - 1));
                  }}
                  className="absolute left-3 sm:left-6 z-[110] w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-110 shadow-2xl cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}

              {/* Central Image Container */}
              <motion.div
                key={activePhoto.image}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-[92vw] max-h-[85vh] flex flex-col items-center justify-center select-none"
              >
                <img
                  src={activePhoto.image}
                  alt={activeModalItem.title}
                  className="max-h-[80vh] max-w-[90vw] object-contain rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] border border-white/15"
                />
                <div className="mt-3 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-3">
                  <p className="text-xs font-bold text-white">
                    {modalActivePhotoIdx === 0 ? "Featured Design" : details.gallery[modalActivePhotoIdx - 1]?.label}
                  </p>
                  <span className="text-[11px] text-brand-perk font-semibold">
                    {modalActivePhotoIdx + 1} / {totalPhotos}
                  </span>
                </div>
              </motion.div>

              {/* Right Navigation Arrow */}
              {details.gallery.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalActivePhotoIdx((prev) => (prev < totalPhotos - 1 ? prev + 1 : 0));
                  }}
                  className="absolute right-3 sm:right-6 z-[110] w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-110 shadow-2xl cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* FINAL BOOKING MODAL (Flow matching user images: Select Event -> Get Price -> Payment) */}
      <ContactModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        topic={
          cartItems.length > 0
            ? `Event360 (${cartItems.length} items: ${cartItems.map((i) => i.title).join(", ")})`
            : "Event360 Custom Experience Package"
        }
        hideAddonServices={true}
        catalogItems={cartItems}
        allCatalogItems={CATALOG_ITEMS}
        onRemoveCatalogItem={removeCartItem}
        onAddCatalogItem={(item) => {
          if (!cartItemIds.includes(item.id)) {
            setCartItemIds((prev) => [...prev, item.id]);
          }
        }}
        additionalNotes={partyNote}
      />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
