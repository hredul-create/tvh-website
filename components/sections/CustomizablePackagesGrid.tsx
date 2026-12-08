"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  SlidersHorizontal,
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Check,
  X,
  Clock,
  Sparkles,
  Utensils,
  Flame,
  ArrowRight,
  Play,
  PlusSquare,
  ShieldCheck,
  ZoomIn
} from "lucide-react";
import ContactModal from "../ContactModal";
import Link from "next/link";

interface MenuCustomSection {
  title: string;
  items: string[];
}

interface MenuItemBreakdown {
  starters: string[];
  mains: string[];
  liveStation: string[];
  riceBreads: string[];
  desserts: string[];
  beverages?: string[];
  customSections?: MenuCustomSection[];
}

interface PackageItem {
  id: string;
  title: string;
  modalTitle?: string;
  serviceType: string;
  tagStarter: string;
  starterFilterId: string;
  isVeg: boolean;
  breakdown: string;
  price: number;
  priceVeg: number;
  nextAvailable: string;
  image: string;
  budgetCategory: "500-650" | "650+" | "under-500";
  foodCategory?: string;
  foodCategories?: string[];
  menu: MenuItemBreakdown;
}

const isDishVeg = (dishName: string): boolean => {
  const name = dishName.toLowerCase();
  if (
    name.includes("chicken") ||
    name.includes("murgh") ||
    name.includes("murg") ||
    name.includes("mutton") ||
    name.includes("fish") ||
    name.includes("prawn") ||
    name.includes("egg") ||
    name.includes("keema") ||
    name.includes("lamb") ||
    name.includes("wings") ||
    name.includes("koli") ||
    name.includes("non-veg") ||
    name.includes("non veg")
  ) {
    return false;
  }
  return true;
};

const getDishImage = (dishName: string): string => {
  const name = dishName.toLowerCase();
  if (name.includes("pudina paneer tikka") || name.includes("pudina paneer") || name.includes("pudina")) {
    return "/catalog/dish-pudina-paneer-tikka.jpg";
  }
  if (name.includes("subz jalfrezi") || name.includes("jalfrezi")) {
    return "/catalog/dish-subz-jalfrezi.jpg";
  }
  if (name.includes("paneer butter masala")) {
    return "/catalog/dish-paneer-butter-masala.jpg";
  }
  if (name.includes("vegetable biryani") || (name.includes("biryani") && !name.includes("chicken"))) {
    return "/catalog/dish-vegetable-biryani.jpg";
  }
  if (name.includes("vegetable samosa") || name.includes("aloo samosa") || name.includes("samosa")) {
    return "/catalog/dish-vegetable-samosa.jpg";
  }
  if (name.includes("murgh tikka") || name.includes("murgh") || name.includes("murg")) {
    return "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("chicken biryani bucket") || (name.includes("chicken") && name.includes("biryani"))) {
    return "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("cheesy triangle") || name.includes("cheese triangle") || name.includes("triangles")) {
    return "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("paneer tikka")) {
    return "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("biryani bucket") || name.includes("paneer biryani")) {
    return "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("chicken pakoda")) {
    return "https://images.unsplash.com/photo-1562967914-608f82629710?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("keema samosa") || name.includes("chicken samosa")) {
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("paneer pakoda") || name.includes("pakoda")) {
    return "/catalog/dish-paneer-pakoda.jpg";
  }
  if (name.includes("vegetable mini burger")) {
    return "/catalog/dish-vegetable-mini-burger.jpg";
  }
  if (name.includes("fresh lime soda") || name.includes("lime soda") || (name.includes("mocktail") && !name.includes("coke"))) {
    return "/catalog/dish-fresh-lime-soda-mocktail.jpg";
  }
  if (name.includes("chocolate pastry") || name.includes("pastry")) {
    return "/catalog/dish-chocolate-pastry.jpg";
  }
  if (name.includes("french fries")) {
    return "/catalog/dish-french-fries.jpg";
  }
  if (name.includes("mini burger") || name.includes("burger")) {
    return "/catalog/dish-mini-burgers.jpg";
  }
  if (name.includes("soda") || name.includes("coke") || name.includes("pepsi") || name.includes("beverage")) {
    return "/catalog/dish-fresh-vibe-soda.jpg";
  }
  if (name.includes("sholey") || name.includes("paneer sholey")) {
    return "/catalog/dish-paneer-sholey-kebab.jpg";
  }
  if (name.includes("hara bara") || name.includes("hara bhara")) {
    return "/catalog/dish-hara-bara-kabab.jpg";
  }
  if (name.includes("hakka noodle") || name.includes("vegetable hakka") || (name.includes("noodle") && !name.includes("singapore"))) {
    return "/catalog/dish-pan-asian-hakka-noodle.jpg";
  }
  if (name.includes("papdi")) {
    return "/catalog/dish-live-papdi-chat.jpg";
  }
  if (name.includes("pani puri")) {
    return "/catalog/dish-live-pani-puri.jpg";
  }
  if (name.includes("bhel puri") || name.includes("bhel")) {
    return "/catalog/dish-live-bhel-puri.jpg";
  }
  if (name.includes("pudina paneer tikka")) {
    return "/catalog/dish-pudina-paneer-tikka.jpg";
  }
  if (name.includes("cauliflower manchurian") || name.includes("gobi manchurian")) {
    return "/catalog/dish-cauliflower-manchurian.jpg";
  }
  if (name.includes("paneer chilli gravy") || name.includes("chilli paneer gravy")) {
    return "/catalog/dish-paneer-chilli-gravy.jpg";
  }
  if (name.includes("dal makhani")) {
    return "/catalog/dish-dal-makhani.jpg";
  }
  if (name.includes("tandoori roti")) {
    return "/catalog/dish-tandoori-roti.jpg";
  }
  if (name.includes("szechwan") && name.includes("rice")) {
    return "/catalog/dish-szechwan-vegetable-fried-rice.jpg";
  }
  if (name.includes("crispy corn") || name === "crispy corn") {
    return "/catalog/dish-crispy-corn.jpg";
  }
  if (name.includes("chilly paneer") || name.includes("paneer chilly")) {
    return "/catalog/dish-chilly-paneer.jpg";
  }
  if (name.includes("dahi ke kebab") || name.includes("dahi kebab")) {
    return "/catalog/dish-dahi-ke-kebab.jpg";
  }
  if (name.includes("subz kofta") || name.includes("kofta")) {
    return "/catalog/dish-subz-kofta-curry.jpg";
  }
  if (name.includes("manchurian")) {
    return "/catalog/dish-manchurian-gravy.jpg";
  }
  if (name.includes("burnt garlic") || name.includes("fried rice")) {
    return "/catalog/dish-burnt-garlic-fried-rice.jpg";
  }
  if (name.includes("fried starters") || (name.includes("live") && name.includes("poori"))) {
    return "/catalog/dish-live-fried-starters-poori.jpg";
  }
  if (name.includes("chocolate pastry") || name.includes("pastry")) {
    return "/catalog/dish-chocolate-pastry.jpg";
  }
  if (name.includes("gulab jamun")) {
    return "/catalog/dish-gulab-jamun.jpg";
  }
  if (name.includes("chole") || name.includes("chana")) {
    return "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("aloo gobi") || name.includes("gobi")) {
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("mix veg") || name.includes("mixed veg")) {
    return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("dal tadka") || name.includes("tadka") || name.includes("yellow dal")) {
    return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("dal makhani") || name.includes("bukhara") || name.includes("peshawari")) {
    return "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("poori") || name.includes("puri")) {
    return "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("jeera rice") || name.includes("pulao") || name.includes("basmati") || name.includes("rice")) {
    return "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("biryani")) {
    return "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("naan") || name.includes("paratha") || name.includes("roti") || name.includes("bread") || name.includes("focaccia")) {
    return "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("paneer")) {
    return "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("fries")) {
    return "/3d-elements/french_fries_3d.png";
  }
  if (name.includes("pasta")) {
    return "/catalog/children-birthday-box-live-chef.jpg";
  }
  if (name.includes("samosa")) {
    return "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("popcorn") || (name.includes("chicken") && !name.includes("biryani") && !name.includes("tikka"))) {
    return "https://images.unsplash.com/photo-1562967914-608f82629710?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("tikka") || name.includes("skewer")) {
    return "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("corn")) {
    return "/catalog/dish-crispy-corn.jpg";
  }
  if (name.includes("dimsum") || name.includes("momo")) {
    return "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("pasta") || name.includes("penne") || name.includes("fusilli")) {
    return "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("kebab") || name.includes("sheek")) {
    return "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("chaat") || name.includes("sev")) {
    return "/catalog/food-live-chaat.jpg";
  }
  if (name.includes("jalebi") || name.includes("halwa") || name.includes("rasmalai") || name.includes("kulfi")) {
    return "https://images.unsplash.com/photo-1605197143984-2a6c8e30b327?w=200&auto=format&fit=crop&q=80";
  }
  if (name.includes("brownie") || name.includes("chocolate") || name.includes("cake") || name.includes("mousse") || name.includes("tiramisu")) {
    return "/catalog/cake-chocolate-truffle.jpg";
  }
  return "/catalog/food-buffet-chafing.jpg";
};

export const CATEGORY_OPTIONS = [
  { id: "accompaniments", label: "Accompaniments" },
  { id: "beverage", label: "Beverage" },
  { id: "salad", label: "Salad" },
  { id: "mains", label: "Mains" },
  { id: "pasta", label: "Pasta" },
  { id: "dessert", label: "Dessert" },
  { id: "starters", label: "Starters" },
  { id: "live-mains", label: "Live Mains" },
  { id: "bread", label: "Bread" },
  { id: "noodle", label: "Noodle" },
  { id: "chaats", label: "Chaats" },
  { id: "live-station", label: "Live Station" },
  { id: "rice", label: "Rice" },
  { id: "custom-designer-cake", label: "Custom Designer Cake" },
];

export const packagesData: PackageItem[] = [
  // 1. Snackbox & Platter Packages (From Image 1)
  {
    id: "tvh-special-birthday-veg",
    title: "TVH Special Birthday Platter (Veg)",
    modalTitle: "TVH Special Birthday Snack Box - Veg",
    serviceType: "Snackbox & Platter",
    tagStarter: "Vegetable Samosa",
    starterFilterId: "vegetable-samosa",
    isVeg: true,
    breakdown: "4 Starters + 1 Dessert + 1 Beverage",
    price: 399,
    priceVeg: 399,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/package-tvh-special-birthday-veg.jpg",
    budgetCategory: "under-500",
    foodCategory: "starters",
    foodCategories: ["starters", "dessert", "beverage", "accompaniments", "custom-designer-cake"],
    menu: {
      starters: ["Vegetable Samosa", "Paneer Pakoda", "French Fries", "Vegetable Mini Burger"],
      mains: [],
      liveStation: [],
      riceBreads: [],
      desserts: ["Chocolate Pastry"],
      beverages: ["Fresh Lime Soda / Mocktail"],
      customSections: [
        {
          title: "STARTERS (4 items)",
          items: ["Vegetable Samosa", "Paneer Pakoda", "French Fries", "Vegetable Mini Burger"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "BEVERAGE (1 items)",
          items: ["Fresh Lime Soda / Mocktail"],
        },
      ],
    },
  },
  {
    id: "tvh-special-birthday-nonveg",
    title: "TVH Special Birthday Platter (Non-Veg)",
    modalTitle: "TVH Special Birthday Snack Box - Non Veg",
    serviceType: "Snackbox & Platter",
    tagStarter: "Chicken Pakoda",
    starterFilterId: "chicken-pakoda",
    isVeg: false,
    breakdown: "4 Starters + 1 Dessert + 1 Beverage",
    price: 449,
    priceVeg: 399,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/package-tvh-special-birthday-nonveg.jpg",
    budgetCategory: "under-500",
    foodCategory: "starters",
    foodCategories: ["starters", "dessert", "beverage", "accompaniments", "custom-designer-cake"],
    menu: {
      starters: ["Chicken Pakoda", "Vegetable Mini Burger", "French Fries", "Keema Samosa"],
      mains: [],
      liveStation: [],
      riceBreads: [],
      desserts: ["Chocolate Pastry"],
      beverages: ["Fresh Lime Soda / Mocktail"],
      customSections: [
        {
          title: "STARTERS (4 items)",
          items: ["Chicken Pakoda", "Vegetable Mini Burger", "French Fries", "Keema Samosa"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "BEVERAGE (1 items)",
          items: ["Fresh Lime Soda / Mocktail"],
        },
      ],
    },
  },
  {
    id: "tvh-platter-box-veg",
    title: "TVH Platter Box - Veg",
    serviceType: "Snackbox & Platter",
    tagStarter: "Crispy Corn",
    starterFilterId: "crispy-corn",
    isVeg: true,
    breakdown: "4 Starters + 1 Rice",
    price: 499,
    priceVeg: 499,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/package-tvh-platter-box-veg.jpg",
    budgetCategory: "under-500",
    foodCategory: "starters",
    foodCategories: ["starters", "rice", "accompaniments"],
    menu: {
      starters: ["Crispy Corn", "Hara Bara Kabab", "Cheesy Triangles", "Paneer Tikka"],
      mains: [],
      liveStation: [],
      riceBreads: ["Paneer Biryani Bucket"],
      desserts: [],
      customSections: [
        {
          title: "STARTERS (4 items)",
          items: ["Crispy Corn", "Hara Bara Kabab", "Cheesy Triangles", "Paneer Tikka"],
        },
        {
          title: "RICE (1 items)",
          items: ["Paneer Biryani Bucket"],
        },
      ],
    },
  },
  {
    id: "tvh-platter-box-nonveg",
    title: "TVH Platter Box - Non Veg",
    serviceType: "Snackbox & Platter",
    tagStarter: "Murgh Tikka",
    starterFilterId: "murgh-tikka",
    isVeg: false,
    breakdown: "4 Starters + 1 Rice",
    price: 549,
    priceVeg: 499,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/package-tvh-platter-box-nonveg.jpg",
    budgetCategory: "500-650",
    foodCategory: "starters",
    foodCategories: ["starters", "rice", "salad", "accompaniments"],
    menu: {
      starters: ["Murgh Tikka", "Hara Bara Kabab", "Crispy Corn", "Cheesy Triangles"],
      mains: [],
      liveStation: [],
      riceBreads: ["Chicken Biryani Bucket"],
      desserts: [],
      customSections: [
        {
          title: "STARTERS (4 items)",
          items: ["Murgh Tikka", "Hara Bara Kabab", "Crispy Corn", "Cheesy Triangles"],
        },
        {
          title: "RICE (1 items)",
          items: ["Chicken Biryani Bucket"],
        },
      ],
    },
  },

  // 2. The Vibe Box Packages
  {
    id: "the-vibe-box-chaat",
    title: "Chaat Box",
    serviceType: "The Vibe Box",
    tagStarter: "Aloo Samosa",
    starterFilterId: "aloo-samosa",
    isVeg: true,
    breakdown: "3 Chaats + 1 Noodle + 1 Dessert",
    price: 349,
    priceVeg: 349,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/chaat-box-hero.jpg",
    budgetCategory: "under-500",
    foodCategory: "chaats",
    foodCategories: ["chaats", "noodle", "dessert"],
    menu: {
      starters: ["Aloo Samosa"],
      mains: [],
      liveStation: [],
      riceBreads: ["Vegetable Hakka Noodle"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "CHAATS (3 items)",
          items: ["Aloo Samosa", "Chaat papdi", "Bhel Puri"],
        },
        {
          title: "NOODLE (1 items)",
          items: ["Vegetable Hakka Noodle"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "children-birthday-special",
    title: "Children Birthday Special Box",
    serviceType: "The Vibe Box",
    tagStarter: "Mini Burgers",
    starterFilterId: "mini-burgers",
    isVeg: true,
    breakdown: "3 Starters + 1 Noodle + 1 Dessert + 1 Beverage",
    price: 349,
    priceVeg: 349,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/children-birthday-box-hero.jpg",
    budgetCategory: "under-500",
    foodCategory: "starters",
    foodCategories: ["starters", "noodle", "dessert", "beverage", "pasta", "custom-designer-cake"],
    menu: {
      starters: ["Mini Burgers", "French Fries", "Crispy Corn"],
      mains: [],
      liveStation: [],
      riceBreads: ["Vegetable Hakka Noodle"],
      desserts: ["Chocolate Pastry"],
      beverages: ["Fresh Vibe Soda / Coke / Pepsi"],
      customSections: [
        {
          title: "STARTERS (3 items)",
          items: ["Mini Burgers", "French Fries", "Crispy Corn"],
        },
        {
          title: "NOODLE (1 items)",
          items: ["Vegetable Hakka Noodle"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "BEVERAGE (1 items)",
          items: ["Fresh Vibe Soda / Coke / Pepsi"],
        },
      ],
    },
  },
  {
    id: "the-vibe-box-indo-chinese",
    title: "Indo Chinese Main Box",
    serviceType: "The Vibe Box",
    tagStarter: "Pudina Paneer Tikka",
    starterFilterId: "paneer-tikka",
    isVeg: true,
    breakdown: "2 Starters + 3 Mains + 1 Bread + 1 Rice + 1 Dessert",
    price: 599,
    priceVeg: 599,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/indo-chinese-box-hero.jpg",
    budgetCategory: "500-650",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Pudina Paneer Tikka", "Cauliflower Manchurian"],
      mains: ["Paneer Chilli Gravy", "Dal Makhani", "Manchurian Gravy"],
      liveStation: [],
      riceBreads: ["Tandoori Roti", "Szechwan Vegetable Fried Rice"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Pudina Paneer Tikka", "Cauliflower Manchurian"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Paneer Chilli Gravy", "Dal Makhani", "Manchurian Gravy"],
        },
        {
          title: "BREAD (1 items)",
          items: ["Tandoori Roti"],
        },
        {
          title: "RICE (1 items)",
          items: ["Szechwan Vegetable Fried Rice"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
      ],
    },
  },
  {
    id: "the-vibe-box-pan-asian",
    title: "Pan Asian Box",
    serviceType: "The Vibe Box",
    tagStarter: "Dahi ke Kebab",
    starterFilterId: "dahi-ke-kebab",
    isVeg: true,
    breakdown: "3 Starters + 2 Mains + 1 Rice + 1 Noodle + 1 Dessert",
    price: 599,
    priceVeg: 599,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/pan-asian-box-hero.jpg",
    budgetCategory: "500-650",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "rice", "noodle", "dessert"],
    menu: {
      starters: ["Dahi ke Kebab", "Chilly Paneer", "Crispy Corn"],
      mains: ["Subz Kofta Curry", "Manchurian Gravy"],
      liveStation: [],
      riceBreads: ["Burnt Garlic Fried Rice", "Vegetable Hakka Noodle"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "STARTERS (3 items)",
          items: ["Dahi ke Kebab", "Chilly Paneer", "Crispy Corn"],
        },
        {
          title: "MAINS (2 items)",
          items: ["Subz Kofta Curry", "Manchurian Gravy"],
        },
        {
          title: "RICE (1 items)",
          items: ["Burnt Garlic Fried Rice"],
        },
        {
          title: "NOODLE (1 items)",
          items: ["Vegetable Hakka Noodle"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
      ],
    },
  },
  {
    id: "the-vibe-box-indian",
    title: "Indian Box",
    serviceType: "The Vibe Box",
    tagStarter: "Hara Bara Kabab",
    starterFilterId: "hara-bara-kabab",
    isVeg: true,
    breakdown: "2 Starters + 3 Mains + 1 Bread + 1 Rice + 1 Dessert",
    price: 599,
    priceVeg: 599,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/indian-box-hero.jpg",
    budgetCategory: "500-650",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Hara Bara Kabab", "Pudina Paneer Tikka"],
      mains: ["Subz Jalfrezi", "Paneer Butter Masala", "Dal Makhani"],
      liveStation: [],
      riceBreads: ["Tandoori Roti", "Vegetable Biryani"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Hara Bara Kabab", "Pudina Paneer Tikka"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Subz Jalfrezi", "Paneer Butter Masala", "Dal Makhani"],
        },
        {
          title: "BREAD (1 items)",
          items: ["Tandoori Roti"],
        },
        {
          title: "RICE (1 items)",
          items: ["Vegetable Biryani"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },

  // 3. The Vibe Box + Live Packages
  {
    id: "children-birthday-special-live",
    title: "Children Birthday Special Box + Live",
    serviceType: "The Vibe Box + Live",
    tagStarter: "Mini Burgers",
    starterFilterId: "mini-burgers",
    isVeg: true,
    breakdown: "1 Beverage + 1 Dessert + 3 Starters + 1 Live Mains + 1 Noodle",
    price: 449,
    priceVeg: 449,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/children-birthday-box-live-chef.jpg",
    budgetCategory: "under-500",
    foodCategory: "starters",
    foodCategories: ["beverage", "dessert", "starters", "live-mains", "noodle", "pasta"],
    menu: {
      starters: ["Mini Burgers", "French Fries", "Crispy Corn"],
      mains: [],
      liveStation: ["Live Pasta Station"],
      riceBreads: ["Vegetable Hakka Noodle"],
      desserts: ["Chocolate Pastry"],
      beverages: ["Fresh Vibe Soda / Coke / Pepsi"],
      customSections: [
        {
          title: "STARTERS (3 items)",
          items: ["Mini Burgers", "French Fries", "Crispy Corn"],
        },
        {
          title: "LIVE MAINS (1 items)",
          items: ["Live Pasta Station"],
        },
        {
          title: "NOODLE (1 items)",
          items: ["Vegetable Hakka Noodle"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "BEVERAGE (1 items)",
          items: ["Fresh Vibe Soda / Coke / Pepsi"],
        },
      ],
    },
  },
  {
    id: "chaat-box-live",
    title: "Chaat Box + Live",
    serviceType: "The Vibe Box + Live",
    tagStarter: "Paneer Sholey Kebab",
    starterFilterId: "paneer-sholey-kebab",
    isVeg: true,
    breakdown: "2 Starters + 1 Noodle + 3 Live Station + 1 Dessert",
    price: 449,
    priceVeg: 449,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/chaat-box-live-chef.jpg",
    budgetCategory: "under-500",
    foodCategory: "chaats",
    foodCategories: ["starters", "noodle", "live-station", "chaats", "dessert", "live-mains"],
    menu: {
      starters: ["Paneer Sholey Kebab", "Hara Bara Kabab"],
      mains: [],
      liveStation: ["Live Papdi Chat", "Live Pani Puri", "Live Bhel Puri"],
      riceBreads: ["Vegetable Hakka Noodle"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Paneer Sholey Kebab", "Hara Bara Kabab"],
        },
        {
          title: "NOODLE (1 items)",
          items: ["Vegetable Hakka Noodle"],
        },
        {
          title: "LIVE STATION (3 items)",
          items: ["Live Papdi Chat", "Live Pani Puri", "Live Bhel Puri"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "indian-box-live",
    title: "Indian Box + Live",
    serviceType: "The Vibe Box + Live",
    tagStarter: "Hara Bara Kabab",
    starterFilterId: "hara-bara-kabab",
    isVeg: true,
    breakdown: "2 Starters + 3 Mains + 1 Bread + 1 Rice + 1 Live Station + 1 Dessert",
    price: 649,
    priceVeg: 649,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/pan-asian-box-live-chef.jpg",
    budgetCategory: "500-650",
    foodCategory: "mains",
    foodCategories: ["starters", "mains", "bread", "rice", "live-station", "dessert"],
    menu: {
      starters: ["Hara Bara Kabab", "Paneer Tikka"],
      mains: ["Paneer Butter Masala", "Dal Makhani", "Mix Veg Curry"],
      liveStation: ["Live Fried Starters / Poori"],
      riceBreads: ["Butter Naan", "Jeera Rice"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Hara Bara Kabab", "Paneer Tikka"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Paneer Butter Masala", "Dal Makhani", "Mix Veg Curry"],
        },
        {
          title: "BREAD (1 items)",
          items: ["Butter Naan"],
        },
        {
          title: "RICE (1 items)",
          items: ["Jeera Rice"],
        },
        {
          title: "LIVE STATION (1 items)",
          items: ["Live Fried Starters / Poori"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "indo-chinese-mains-box-live",
    title: "Indo Chinese Mains Box + Live",
    serviceType: "The Vibe Box + Live",
    tagStarter: "Crispy Corn",
    starterFilterId: "crispy-corn",
    isVeg: true,
    breakdown: "2 Starters + 3 Mains + 1 Rice + 1 Dessert + 1 Live Station + 1 Bread",
    price: 649,
    priceVeg: 649,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/pan-asian-box-live-chef.jpg",
    budgetCategory: "500-650",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "rice", "dessert", "live-station", "bread"],
    menu: {
      starters: ["Crispy Corn", "Chilly Paneer"],
      mains: ["Manchurian Gravy", "Subz Kofta Curry", "Dal Tadka"],
      liveStation: ["Live Fried Starters / Poori"],
      riceBreads: ["Burnt Garlic Fried Rice", "Butter Roti"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Crispy Corn", "Chilly Paneer"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Manchurian Gravy", "Subz Kofta Curry", "Dal Tadka"],
        },
        {
          title: "RICE (1 items)",
          items: ["Burnt Garlic Fried Rice"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "LIVE STATION (1 items)",
          items: ["Live Fried Starters / Poori"],
        },
        {
          title: "BREAD (1 items)",
          items: ["Butter Roti"],
        },
      ],
    },
  },
  {
    id: "pan-asian-box-live",
    title: "Pan Asian Box + Live",
    serviceType: "The Vibe Box + Live",
    tagStarter: "Crispy Corn",
    starterFilterId: "crispy-corn",
    isVeg: true,
    breakdown: "3 Starters + 2 Mains + 1 Rice + 1 Noodle + 1 Live Station + 1 Dessert",
    price: 649,
    priceVeg: 649,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/pan-asian-box-live-chef.jpg",
    budgetCategory: "500-650",
    foodCategory: "mains",
    foodCategories: ["starters", "mains", "rice", "noodle", "live-station", "live-mains", "bread", "dessert", "pasta"],
    menu: {
      starters: ["Crispy Corn", "Chilly Paneer", "Dahi ke Kebab"],
      mains: ["Subz Kofta Curry", "Manchurian Gravy"],
      liveStation: ["Live Fried Starters / Poori"],
      riceBreads: ["Burnt Garlic Fried Rice", "Vegetable Hakka Noodle"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "STARTERS (3 items)",
          items: ["Crispy Corn", "Chilly Paneer", "Dahi ke Kebab"],
        },
        {
          title: "MAINS (2 items)",
          items: ["Subz Kofta Curry", "Manchurian Gravy"],
        },
        {
          title: "RICE (1 items)",
          items: ["Burnt Garlic Fried Rice"],
        },
        {
          title: "NOODLE (1 items)",
          items: ["Vegetable Hakka Noodle"],
        },
        {
          title: "LIVE STATION (1 items)",
          items: ["Live Fried Starters / Poori"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
      ],
    },
  },

  // 4. The Vibe Buffet Packages
  {
    id: "tvh-kids-birthday-buffet",
    title: "TVH Kids Birthday Buffet",
    serviceType: "The Vibe Buffet",
    tagStarter: "Mini Burgers",
    starterFilterId: "mini-burgers",
    isVeg: true,
    breakdown: "3 Starters + 1 Bread + 1 Rice + 1 Noodle + 1 Dessert + 1 Beverage",
    price: 499,
    priceVeg: 499,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-kids-birthday.jpg",
    budgetCategory: "under-500",
    foodCategory: "starters",
    foodCategories: ["starters", "bread", "rice", "noodle", "dessert", "beverage"],
    menu: {
      starters: ["Mini Burgers", "French Fries", "Crispy Corn"],
      mains: [],
      liveStation: [],
      riceBreads: ["Butter Naan", "Jeera Rice", "Vegetable Hakka Noodle"],
      desserts: ["Chocolate Pastry"],
      beverages: ["Fresh Vibe Soda / Coke / Pepsi"],
      customSections: [
        {
          title: "STARTERS (3 items)",
          items: ["Mini Burgers", "French Fries", "Crispy Corn"],
        },
        {
          title: "BREAD (1 items)",
          items: ["Butter Naan"],
        },
        {
          title: "RICE (1 items)",
          items: ["Jeera Rice"],
        },
        {
          title: "NOODLE (1 items)",
          items: ["Vegetable Hakka Noodle"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "BEVERAGE (1 items)",
          items: ["Fresh Vibe Soda / Coke / Pepsi"],
        },
      ],
    },
  },
  {
    id: "tvh-southern-soul-buffet",
    title: "TVH Southern Soul Buffet",
    serviceType: "The Vibe Buffet",
    tagStarter: "Hara Bara Kabab",
    starterFilterId: "hara-bara-kabab",
    isVeg: true,
    breakdown: "2 Starters + 3 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 549,
    priceVeg: 549,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-southern-soul.jpg",
    budgetCategory: "500-650",
    foodCategory: "mains",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Hara Bara Kabab", "Paneer Sholey Kebab"],
      mains: ["Ennai Kathirikai Curry", "Avial", "Dal Tadka"],
      liveStation: [],
      riceBreads: ["Malabar Parotta", "Poori", "Curd Rice", "Bisi Bele Bath"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Hara Bara Kabab", "Paneer Sholey Kebab"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Ennai Kathirikai Curry", "Avial", "Dal Tadka"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Malabar Parotta", "Poori"],
        },
        {
          title: "RICE (2 items)",
          items: ["Curd Rice", "Bisi Bele Bath"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "tvh-weekend-special-buffet",
    title: "TVH Weekend Special Buffet",
    serviceType: "The Vibe Buffet",
    tagStarter: "Crispy Corn",
    starterFilterId: "crispy-corn",
    isVeg: true,
    breakdown: "3 Starters + 3 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 649,
    priceVeg: 649,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-weekend-special-veg.jpg",
    budgetCategory: "500-650",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Crispy Corn", "Paneer Tikka", "Hara Bara Kabab"],
      mains: ["Paneer Butter Masala", "Dal Makhani", "Mix Veg Curry"],
      liveStation: [],
      riceBreads: ["Butter Naan", "Butter Roti", "Jeera Rice", "Basmati Biryani"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (3 items)",
          items: ["Crispy Corn", "Paneer Tikka", "Hara Bara Kabab"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Paneer Butter Masala", "Dal Makhani", "Mix Veg Curry"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Butter Roti"],
        },
        {
          title: "RICE (2 items)",
          items: ["Jeera Rice", "Basmati Biryani"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "tvh-north-delicacy-buffet",
    title: "TVH North Delicacy Buffet",
    serviceType: "The Vibe Buffet",
    tagStarter: "Paneer Tikka",
    starterFilterId: "paneer-tikka",
    isVeg: true,
    breakdown: "2 Starters + 4 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 699,
    priceVeg: 699,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-north-delicacy.jpg",
    budgetCategory: "650+",
    foodCategory: "mains",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Paneer Tikka", "Dahi ke Kebab"],
      mains: ["Paneer Butter Masala", "Dal Makhani", "Subz Kofta Curry", "Chole Masala"],
      liveStation: [],
      riceBreads: ["Butter Naan", "Butter Roti", "Jeera Rice", "Basmati Pulao"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Paneer Tikka", "Dahi ke Kebab"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Paneer Butter Masala", "Dal Makhani", "Subz Kofta Curry", "Chole Masala"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Butter Roti"],
        },
        {
          title: "RICE (2 items)",
          items: ["Jeera Rice", "Basmati Pulao"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "tvh-weekend-special-rooftop",
    title: "TVH Weekend Special Buffet (Premium)",
    serviceType: "The Vibe Buffet",
    tagStarter: "Murgh Tikka",
    starterFilterId: "murgh-tikka",
    isVeg: false,
    breakdown: "3 Starters + 3 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 699,
    priceVeg: 699,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-weekend-special-rooftop.jpg",
    budgetCategory: "650+",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Murgh Tikka", "Crispy Corn", "Hara Bara Kabab"],
      mains: ["Butter Chicken", "Dal Makhani", "Paneer Butter Masala"],
      liveStation: [],
      riceBreads: ["Butter Naan", "Butter Roti", "Chicken Biryani Bucket", "Jeera Rice"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (3 items)",
          items: ["Murgh Tikka", "Crispy Corn", "Hara Bara Kabab"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Butter Chicken", "Dal Makhani", "Paneer Butter Masala"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Butter Roti"],
        },
        {
          title: "RICE (2 items)",
          items: ["Chicken Biryani Bucket", "Jeera Rice"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "tvh-punjabi-pitara-buffet",
    title: "TVH Punjabi Pitara Buffet",
    serviceType: "The Vibe Buffet",
    tagStarter: "Paneer Tikka",
    starterFilterId: "paneer-tikka",
    isVeg: true,
    breakdown: "2 Starters + 4 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 749,
    priceVeg: 749,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-punjabi-pitara.jpg",
    budgetCategory: "650+",
    foodCategory: "mains",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Paneer Tikka", "Hara Bara Kabab"],
      mains: ["Paneer Butter Masala", "Dal Makhani", "Subz Kofta Curry", "Chole Masala"],
      liveStation: [],
      riceBreads: ["Butter Naan", "Butter Roti", "Jeera Rice", "Basmati Pulao"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Paneer Tikka", "Hara Bara Kabab"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Paneer Butter Masala", "Dal Makhani", "Subz Kofta Curry", "Chole Masala"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Butter Roti"],
        },
        {
          title: "RICE (2 items)",
          items: ["Jeera Rice", "Basmati Pulao"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "tvh-indo-chinese-feast-veg",
    title: "TVH Indo Chinese Buffet (Veg)",
    serviceType: "The Vibe Buffet",
    tagStarter: "Crispy Corn",
    starterFilterId: "crispy-corn",
    isVeg: true,
    breakdown: "1 Dessert + 2 Starters + 4 Mains + 2 Rice + 1 Bread",
    price: 749,
    priceVeg: 749,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-indo-chinese-veg.jpg",
    budgetCategory: "650+",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "rice", "bread", "dessert", "noodle"],
    menu: {
      starters: ["Crispy Corn", "Chilly Paneer"],
      mains: ["Manchurian Gravy", "Subz Kofta Curry", "Dal Tadka", "Mix Veg Curry"],
      liveStation: [],
      riceBreads: ["Burnt Garlic Fried Rice", "Vegetable Hakka Noodle", "Butter Roti"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "STARTERS (2 items)",
          items: ["Crispy Corn", "Chilly Paneer"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Manchurian Gravy", "Subz Kofta Curry", "Dal Tadka", "Mix Veg Curry"],
        },
        {
          title: "RICE (2 items)",
          items: ["Burnt Garlic Fried Rice", "Vegetable Hakka Noodle"],
        },
        {
          title: "BREAD (1 items)",
          items: ["Butter Roti"],
        },
      ],
    },
  },
  {
    id: "tvh-indo-chinese-feast-nonveg",
    title: "TVH Indo Chinese Buffet (Non-Veg)",
    serviceType: "The Vibe Buffet",
    tagStarter: "Chicken Pakoda",
    starterFilterId: "chicken-pakoda",
    isVeg: false,
    breakdown: "2 Starters + 4 Mains + 2 Rice + 1 Bread + 1 Dessert",
    price: 749,
    priceVeg: 749,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-indo-chinese-nonveg.jpg",
    budgetCategory: "650+",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "rice", "bread", "dessert", "noodle"],
    menu: {
      starters: ["Chicken Pakoda", "Crispy Corn"],
      mains: ["Manchurian Gravy", "Subz Kofta Curry", "Dal Tadka", "Butter Chicken"],
      liveStation: [],
      riceBreads: ["Burnt Garlic Fried Rice", "Vegetable Hakka Noodle", "Butter Roti"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Chicken Pakoda", "Crispy Corn"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Manchurian Gravy", "Subz Kofta Curry", "Dal Tadka", "Butter Chicken"],
        },
        {
          title: "RICE (2 items)",
          items: ["Burnt Garlic Fried Rice", "Vegetable Hakka Noodle"],
        },
        {
          title: "BREAD (1 items)",
          items: ["Butter Roti"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
      ],
    },
  },
  {
    id: "tvh-north-delicacy-nonveg",
    title: "TVH North Delicacy Buffet (Non-Veg)",
    serviceType: "The Vibe Buffet",
    tagStarter: "Murgh Tikka",
    starterFilterId: "murgh-tikka",
    isVeg: false,
    breakdown: "2 Starters + 4 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 749,
    priceVeg: 749,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-north-delicacy-nonveg.jpg",
    budgetCategory: "650+",
    foodCategory: "mains",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Murgh Tikka", "Paneer Tikka"],
      mains: ["Butter Chicken", "Dal Makhani", "Paneer Butter Masala", "Mix Veg Curry"],
      liveStation: [],
      riceBreads: ["Butter Naan", "Butter Roti", "Chicken Biryani Bucket", "Jeera Rice"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Murgh Tikka", "Paneer Tikka"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Butter Chicken", "Dal Makhani", "Paneer Butter Masala", "Mix Veg Curry"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Butter Roti"],
        },
        {
          title: "RICE (2 items)",
          items: ["Chicken Biryani Bucket", "Jeera Rice"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "tvh-nati-style-buffet",
    title: "TVH Nati Style Buffet",
    serviceType: "The Vibe Buffet",
    tagStarter: "Hara Bara Kabab",
    starterFilterId: "hara-bara-kabab",
    isVeg: false,
    breakdown: "2 Starters + 4 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 799,
    priceVeg: 799,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-nati-style.jpg",
    budgetCategory: "650+",
    foodCategory: "mains",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert"],
    menu: {
      starters: ["Hara Bara Kabab", "Crispy Corn"],
      mains: ["Nati Koli Saaru", "Dal Tadka", "Paneer Butter Masala", "Mix Veg Curry"],
      liveStation: [],
      riceBreads: ["Butter Naan", "Poori", "Chicken Biryani Bucket", "Jeera Rice"],
      desserts: ["Gulab Jamun"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Hara Bara Kabab", "Crispy Corn"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Nati Koli Saaru", "Dal Tadka", "Paneer Butter Masala", "Mix Veg Curry"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Poori"],
        },
        {
          title: "RICE (2 items)",
          items: ["Chicken Biryani Bucket", "Jeera Rice"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Gulab Jamun"],
        },
      ],
    },
  },
  {
    id: "tvh-indo-continental-buffet-veg",
    title: "TVH Indo Continental Buffet (Veg)",
    serviceType: "The Vibe Buffet",
    tagStarter: "Crispy Corn",
    starterFilterId: "crispy-corn",
    isVeg: true,
    breakdown: "2 Starters + 4 Mains + 2 Bread + 2 Rice + 1 Dessert",
    price: 799,
    priceVeg: 799,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-indo-continental-veg.jpg",
    budgetCategory: "650+",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert", "pasta"],
    menu: {
      starters: ["Crispy Corn", "Cheesy Triangles"],
      mains: ["Paneer Butter Masala", "Dal Makhani", "Subz Kofta Curry", "Live Pasta Station"],
      liveStation: [],
      riceBreads: ["Butter Naan", "Butter Roti", "Jeera Rice", "Burnt Garlic Fried Rice"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "STARTERS (2 items)",
          items: ["Crispy Corn", "Cheesy Triangles"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Paneer Butter Masala", "Dal Makhani", "Subz Kofta Curry", "Live Pasta Station"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Butter Roti"],
        },
        {
          title: "RICE (2 items)",
          items: ["Jeera Rice", "Burnt Garlic Fried Rice"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
      ],
    },
  },
  {
    id: "tvh-indo-continental-buffet-nonveg",
    title: "TVH Indo Continental Buffet (Non-Veg)",
    serviceType: "The Vibe Buffet",
    tagStarter: "Chicken Pakoda",
    starterFilterId: "chicken-pakoda",
    isVeg: false,
    breakdown: "2 Rice + 2 Bread + 1 Dessert + 4 Mains + 2 Starters",
    price: 799,
    priceVeg: 799,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/buffet-indo-continental-nonveg.jpg",
    budgetCategory: "650+",
    foodCategory: "starters",
    foodCategories: ["starters", "mains", "bread", "rice", "dessert", "pasta"],
    menu: {
      starters: ["Chicken Pakoda", "Crispy Corn"],
      mains: ["Butter Chicken", "Dal Makhani", "Paneer Butter Masala", "Live Pasta Station"],
      liveStation: [],
      riceBreads: ["Chicken Biryani Bucket", "Jeera Rice", "Butter Naan", "Butter Roti"],
      desserts: ["Chocolate Pastry"],
      customSections: [
        {
          title: "RICE (2 items)",
          items: ["Chicken Biryani Bucket", "Jeera Rice"],
        },
        {
          title: "BREAD (2 items)",
          items: ["Butter Naan", "Butter Roti"],
        },
        {
          title: "DESSERT (1 items)",
          items: ["Chocolate Pastry"],
        },
        {
          title: "MAINS (4 items)",
          items: ["Butter Chicken", "Dal Makhani", "Paneer Butter Masala", "Live Pasta Station"],
        },
        {
          title: "STARTERS (2 items)",
          items: ["Chicken Pakoda", "Crispy Corn"],
        },
      ],
    },
  },
  {
    id: "the-vibe-buffet-grand",
    title: "The Vibe Grand Buffet Spread",
    serviceType: "The Vibe Buffet",
    tagStarter: "Dahi ke Kebab",
    starterFilterId: "dahi-ke-kebab",
    isVeg: true,
    breakdown: "4 Starters + 3 Mains + 2 Rice + Breads + 2 Live Stations + 2 Desserts",
    price: 799,
    priceVeg: 799,
    nextAvailable: "Today 7:00 PM",
    image: "/catalog/decor-banquet-dining.jpg",
    budgetCategory: "650+",
    foodCategory: "live-mains",
    foodCategories: ["starters", "mains", "live-mains", "live-station", "chaats", "rice", "bread", "dessert", "salad", "accompaniments"],
    menu: {
      starters: ["Dahi ke Kebab", "Paneer Sholey Kebab", "Hara Bara Kabab", "Crispy Corn"],
      mains: ["Subz Kofta Curry", "Manchurian Gravy", "Dal Makhani"],
      liveStation: ["Live Papdi Chat", "Live Pani Puri"],
      riceBreads: ["Burnt Garlic Fried Rice", "Jeera Basmati Pulao"],
      desserts: ["Gulab Jamun", "Chocolate Pastry"],
      customSections: [
        {
          title: "STARTERS (4 items)",
          items: ["Dahi ke Kebab", "Paneer Sholey Kebab", "Hara Bara Kabab", "Crispy Corn"],
        },
        {
          title: "MAINS (3 items)",
          items: ["Subz Kofta Curry", "Manchurian Gravy", "Dal Makhani"],
        },
        {
          title: "LIVE STATION (2 items)",
          items: ["Live Papdi Chat", "Live Pani Puri"],
        },
        {
          title: "RICE & BREADS (2 items)",
          items: ["Burnt Garlic Fried Rice", "Jeera Basmati Pulao"],
        },
        {
          title: "DESSERTS (2 items)",
          items: ["Gulab Jamun", "Chocolate Pastry"],
        },
      ],
    },
  },
];

interface Props {
  selectedServiceName?: string;
  isVegOnly?: boolean;
  externalActivePackageId?: string | null;
  onCloseExternalPackage?: () => void;
}

type FilterTab = "service" | "venue" | "budget" | "category";

export default function CustomizablePackagesGrid({
  selectedServiceName = "Snackbox & Platter",
  isVegOnly = false,
  externalActivePackageId = null,
  onCloseExternalPackage,
}: Props) {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState<boolean>(false);
  const [activeFilterTab, setActiveFilterTab] = useState<FilterTab>("budget");
  const [selectedVenue, setSelectedVenue] = useState<string>("home");
  const [selectedServiceOption, setSelectedServiceOption] = useState<string>(selectedServiceName);

  const [selectedBudget, setSelectedBudget] = useState<string | null>(null);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"popularity" | "price-asc" | "price-desc">("popularity");
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState<boolean>(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const [activeMenuPackage, setActiveMenuPackage] = useState<PackageItem | null>(null);
  const [bookingPackage, setBookingPackage] = useState<PackageItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedServiceName) {
      setSelectedServiceOption(selectedServiceName);
    }
  }, [selectedServiceName]);

  useEffect(() => {
    if (externalActivePackageId) {
      const found = packagesData.find((p) => p.id === externalActivePackageId);
      if (found) {
        setActiveMenuPackage(found);
      }
    }
  }, [externalActivePackageId]);

  const handleCloseMenuModal = () => {
    setLightboxIndex(null);
    setActiveMenuPackage(null);
    onCloseExternalPackage?.();
  };

  const allDishes = useMemo(() => {
    if (!activeMenuPackage) return [];
    if (activeMenuPackage.menu.customSections) {
      return activeMenuPackage.menu.customSections.flatMap((s) => s.items);
    }
    return [
      ...activeMenuPackage.menu.mains,
      ...activeMenuPackage.menu.riceBreads,
      ...activeMenuPackage.menu.starters,
      ...activeMenuPackage.menu.desserts,
      ...activeMenuPackage.menu.liveStation,
    ];
  }, [activeMenuPackage]);

  const lightboxGallery = useMemo(() => {
    if (!activeMenuPackage) return [];
    const heroTitle = activeMenuPackage.modalTitle || activeMenuPackage.title;
    return [
      {
        src: activeMenuPackage.image,
        title: heroTitle,
        subtitle: selectedServiceName,
        isVeg: activeMenuPackage.isVeg,
      },
      ...allDishes.map((dish) => ({
        src: getDishImage(dish),
        title: dish,
        subtitle: heroTitle,
        isVeg: isDishVeg(dish),
      })),
    ];
  }, [activeMenuPackage, allDishes, selectedServiceName]);

  const openLightboxByDish = (dishName: string) => {
    const idx = allDishes.indexOf(dishName);
    setLightboxIndex(idx >= 0 ? idx + 1 : 0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight" && lightboxGallery.length > 0) {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % lightboxGallery.length));
      } else if (e.key === "ArrowLeft" && lightboxGallery.length > 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + lightboxGallery.length) % lightboxGallery.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, lightboxGallery.length]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setIsSortDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openFilterModal = (tab: FilterTab = "budget") => {
    setActiveFilterTab(tab);
    setIsFilterModalOpen(true);
  };

  const filteredPackages = useMemo(() => {
    let result = [...packagesData];

    // Filter by selected service format
    const activeService = (selectedServiceOption || selectedServiceName || "").trim().toLowerCase();
    if (activeService) {
      const serviceMatches = result.filter((p) => {
        const pService = p.serviceType.toLowerCase();
        if (pService === activeService) return true;
        if (activeService.includes("snackbox") && pService.includes("snackbox")) return true;
        if (activeService.includes("live") && pService.includes("live")) return true;
        if (activeService.includes("buffet") && pService.includes("buffet")) return true;
        if (activeService === "the vibe box" && pService === "the vibe box") return true;
        return false;
      });
      if (serviceMatches.length > 0) {
        result = serviceMatches;
      }
    }

    if (isVegOnly) {
      result = result.filter((p) => p.isVeg);
    }

    if (selectedBudget === "under-500") {
      result = result.filter((p) => (isVegOnly ? p.priceVeg : p.price) < 500);
    } else if (selectedBudget === "500-650") {
      result = result.filter((p) => {
        const pr = isVegOnly ? p.priceVeg : p.price;
        return pr >= 500 && pr <= 650;
      });
    } else if (selectedBudget === "650+") {
      result = result.filter((p) => {
        const pr = isVegOnly ? p.priceVeg : p.price;
        return pr > 650;
      });
    }

    if (selectedFoodCategory) {
      result = result.filter((p) => {
        if (p.foodCategories && p.foodCategories.includes(selectedFoodCategory)) {
          return true;
        }
        if (p.foodCategory === selectedFoodCategory) {
          return true;
        }
        const cat = selectedFoodCategory.toLowerCase();
        if (cat === "starters" && p.menu.starters.length > 0) return true;
        if (cat === "mains" && p.menu.mains.length > 0) return true;
        if (cat === "dessert" && p.menu.desserts.length > 0) return true;
        if (cat === "beverage" && p.menu.beverages && p.menu.beverages.length > 0) return true;
        if (cat === "rice" && p.menu.riceBreads.some((r) => r.toLowerCase().includes("rice") || r.toLowerCase().includes("biryani") || r.toLowerCase().includes("pulao"))) return true;
        if (cat === "bread" && p.menu.riceBreads.some((r) => r.toLowerCase().includes("roti") || r.toLowerCase().includes("naan") || r.toLowerCase().includes("poori"))) return true;
        if (cat === "noodle" && p.menu.riceBreads.some((r) => r.toLowerCase().includes("noodle"))) return true;
        if (cat === "live-station" && p.menu.liveStation.length > 0) return true;
        if (cat === "chaats" && (p.menu.liveStation.some((l) => l.toLowerCase().includes("chat") || l.toLowerCase().includes("puri")) || p.title.toLowerCase().includes("chaat"))) return true;
        if (cat === "live-mains" && (p.menu.liveStation.length > 0 || p.serviceType.toLowerCase().includes("live"))) return true;
        if (p.menu.customSections) {
          return p.menu.customSections.some((s) => s.title.toLowerCase().includes(cat.replace("-", " ")));
        }
        return false;
      });
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => {
        const priceA = isVegOnly ? a.priceVeg : a.price;
        const priceB = isVegOnly ? b.priceVeg : b.price;
        return priceA - priceB;
      });
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => {
        const priceA = isVegOnly ? a.priceVeg : a.price;
        const priceB = isVegOnly ? b.priceVeg : b.price;
        return priceB - priceA;
      });
    }

    return result;
  }, [selectedServiceOption, selectedServiceName, isVegOnly, selectedBudget, selectedFoodCategory, sortBy]);

  const activeFiltersCount = (selectedBudget ? 1 : 0) + (selectedFoodCategory ? 1 : 0);

  const renderDishCard = (item: string, idx: number, isLiveCounter = false) => (
    <button
      key={idx}
      type="button"
      onClick={() => openLightboxByDish(item)}
      className={`w-full text-left flex items-center justify-between p-2.5 sm:p-3 rounded-xl border !shadow-none transition-all gap-3 cursor-pointer group ${
        isLiveCounter
          ? "bg-brand-perk/10 border-brand-perk/25 hover:border-brand-perk/45"
          : "bg-[#FAFAFA] dark:bg-white/5 border-[#14140F]/10 dark:border-white/10 hover:border-[#14140F]/25 dark:hover:border-white/20"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-[#14140F]/10 dark:border-white/10">
          <img
            src={getDishImage(item)}
            alt={item}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 flex items-center justify-center transition-colors">
            <ZoomIn size={14} className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow" />
          </div>
        </div>
        <span
          className={`text-xs sm:text-sm font-semibold truncate ${
            isLiveCounter ? "text-brand-perk" : "text-white"
          }`}
        >
          {item}
        </span>
      </div>
      <div
        className={`w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 ${
          isDishVeg(item) ? "border-green-500" : "border-red-600"
        }`}
        title={isDishVeg(item) ? "Vegetarian" : "Non-Vegetarian"}
      >
        <div
          className={`w-2 h-2 rounded-full ${
            isDishVeg(item) ? "bg-green-500" : "bg-red-600"
          }`}
        />
      </div>
    </button>
  );

  return (
    <div className="mt-14 pt-8">
      {/* Booking Modal */}
      {bookingPackage && (
        <ContactModal
          isOpen={!!bookingPackage}
          onClose={() => setBookingPackage(null)}
          topic={`${bookingPackage.title} (${selectedServiceName} - ₹${isVegOnly ? bookingPackage.priceVeg : bookingPackage.price}/person)`}
        />
      )}

      {/* ======================================================== */}
      {/* 1. TOP FILTER GROUPS: BUDGET RANGE & CATEGORY */}
      {/* ======================================================== */}
      <div className="space-y-4 mb-8">
        {/* Budget Range */}
        <div>
          <div className="mb-2.5">
            <span className="text-[15px] font-black text-brand-perk tracking-[0.2em] uppercase">
              BUDGET RANGE
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {[
              { id: "500-650", label: "₹500 - ₹650" },
              { id: "650+", label: "₹650+" },
            ].map((b) => {
              const active = selectedBudget === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSelectedBudget((prev) => (prev === b.id ? null : b.id));
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                    active
                      ? "bg-brand-perk text-[#14140F] border-brand-perk shadow-md shadow-brand-perk/20"
                      : "bg-white/5 hover:bg-white/10 text-white/80 border-white/15"
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category */}
        <div>
          <div className="mb-2.5">
            <span className="text-[15px] font-black text-brand-perk tracking-[0.2em] uppercase">
              CATEGORY
            </span>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {CATEGORY_OPTIONS.map((c) => {
              const active = selectedFoodCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedFoodCategory((prev) => (prev === c.id ? null : c.id));
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-brand-perk text-[#14140F] border-brand-perk shadow-md shadow-brand-perk/20"
                      : "bg-white/5 hover:bg-white/10 text-white/80 border-white/15"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. FILTER & SORT STRIP (With brand-perk accent) */}
      {/* ======================================================== */}
      <div className="relative border-t-2 border-brand-perk pt-5 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Left: Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Filters Count Pill */}
            <button
              onClick={() => openFilterModal("budget")}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 hover:border-white/30 text-white text-xs font-bold transition-all"
            >
              <SlidersHorizontal size={13} className="text-brand-perk" />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-brand-perk text-[#14140F] text-[10px] flex items-center justify-center font-black">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Sort Toggle */}
            <button
              onClick={() => {
                setSortBy((prev) =>
                  prev === "popularity"
                    ? "price-asc"
                    : prev === "price-asc"
                    ? "price-desc"
                    : "popularity"
                );
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 hover:border-white/30 text-white/80 hover:text-white text-xs font-bold transition-all"
            >
              <ArrowUpDown size={13} />
              <span>Sort</span>
            </button>

            {/* Selected Service Badge */}
            <button
              onClick={() => openFilterModal("service")}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-perk/15 border border-brand-perk/40 text-brand-perk text-xs font-bold hover:bg-brand-perk/25 transition-colors"
            >
              <span className="text-[11px]">⚡</span>
              <span>{selectedServiceOption || selectedServiceName}</span>
              <ChevronDown size={13} />
            </button>

            {/* Location Pill */}
            <button
              onClick={() => openFilterModal("venue")}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/80 hover:text-white text-xs font-bold transition-colors"
            >
              <span className="text-[11px]">📍</span>
              <span className="capitalize">{selectedVenue}</span>
              <ChevronDown size={13} />
            </button>

            {/* Budget Dropdown Pill */}
            <button
              onClick={() => openFilterModal("budget")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                selectedBudget
                  ? "bg-brand-perk text-[#14140F] border-brand-perk font-bold shadow-sm shadow-brand-perk/20"
                  : "bg-white/5 border-white/15 text-white/80 hover:text-white"
              }`}
            >
              <span className="text-[11px]">🏷️</span>
              <span>{selectedBudget ? `₹${selectedBudget}` : "Budget"}</span>
              <ChevronDown size={13} />
            </button>

            {/* Category Dropdown Pill */}
            <button
              onClick={() => openFilterModal("category")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                selectedFoodCategory
                  ? "bg-brand-perk text-[#14140F] border-brand-perk font-bold shadow-sm shadow-brand-perk/20"
                  : "bg-white/5 border-white/15 text-white/80 hover:text-white"
              }`}
            >
              <span className="text-[11px]">🍱</span>
              <span>Category</span>
              <ChevronDown size={13} />
            </button>
          </div>

          {/* Right: Count & Sort by popularity */}
          <div className="flex items-center justify-between sm:justify-end gap-4 self-end lg:self-auto">
            <div className="text-right">
              <div className="text-sm font-black text-white">
                {filteredPackages.length} Packages
              </div>
              <div className="text-[10px] font-bold text-brand-perk uppercase tracking-wider">
                Fully Customizable
              </div>
            </div>

            <div className="h-6 w-px bg-white/15 hidden sm:block" />

            <div ref={sortDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setIsSortDropdownOpen((prev) => !prev)}
                className={`flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                  isSortDropdownOpen
                    ? "bg-white/10 border-brand-perk text-white shadow-[0_0_15px_rgba(190,255,80,0.2)]"
                    : "bg-white/5 border-white/15 text-white/80 hover:text-white hover:border-white/30"
                }`}
                aria-haspopup="listbox"
                aria-expanded={isSortDropdownOpen}
              >
                <ArrowUpDown size={13} className="text-brand-perk" />
                <span>
                  {sortBy === "popularity"
                    ? "Sort by popularity"
                    : sortBy === "price-asc"
                    ? "Price: Low to High"
                    : "Price: High to Low"}
                </span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${
                    isSortDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isSortDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-2 w-56 bg-[#16161D] border border-white/15 rounded-2xl shadow-2xl shadow-black/90 p-1.5 z-50 backdrop-blur-xl"
                    role="listbox"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-white/40">
                      Sort Packages
                    </div>
                    {[
                      { id: "popularity", label: "Sort by popularity" },
                      { id: "price-asc", label: "Price: Low to High" },
                      { id: "price-desc", label: "Price: High to Low" },
                    ].map((opt) => {
                      const isSelected = sortBy === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSortBy(opt.id as "popularity" | "price-asc" | "price-desc");
                            setIsSortDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition-all cursor-pointer ${
                            isSelected
                              ? "bg-brand-perk text-[#14140F] font-bold shadow-sm"
                              : "text-white/80 hover:text-white hover:bg-white/5 font-medium"
                          }`}
                          role="option"
                          aria-selected={isSelected}
                        >
                          <span>{opt.label}</span>
                          {isSelected && (
                            <Check size={13} strokeWidth={3} className="text-[#14140F]" />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>



      {/* ======================================================== */}
      {/* 4. PACKAGES GRID */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredPackages.map((pkg) => {
          const displayPrice = isVegOnly ? pkg.priceVeg : pkg.price;

          return (
            <motion.div
              key={pkg.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-[#141419] border border-white/10 hover:border-white/25 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_3px_12px_rgba(20,20,15,0.06)] dark:shadow-xl group transition-all"
            >
              <div>
                {/* Image Container with Starter Overlay */}
                <div className="relative h-44 w-full overflow-hidden bg-black/60">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  {/* Featured Starter Pill (Bottom Left of image) */}
                  {pkg.tagStarter && (
                    <div className="absolute bottom-2.5 left-2.5 z-10" data-preserve-dark="true">
                      <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#141414]/90 text-white/90 border border-white/20 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-perk" />
                        {pkg.tagStarter}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-4">
                  {/* Title & Veg / Non-Veg Symbol */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-black text-white text-sm tracking-tight leading-snug line-clamp-2 group-hover:text-brand-perk transition-colors">
                      {pkg.title}
                    </h4>

                    {/* Standard Indian Veg / Non-Veg Icon */}
                    <div
                      className={`w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 mt-0.5 ${
                        pkg.isVeg ? "border-green-500" : "border-red-600"
                      }`}
                      title={pkg.isVeg ? "Pure Vegetarian Option" : "Non-Vegetarian Option"}
                    >
                      <div className={`w-2 h-2 rounded-full ${pkg.isVeg ? "bg-green-500" : "bg-red-600"}`} />
                    </div>
                  </div>

                  {/* Course Breakdown */}
                  <p className="text-xs text-white/60 leading-relaxed mb-4 min-h-[3rem]">
                    {pkg.breakdown}
                  </p>

                  {/* Price Row */}
                  <div className="flex items-baseline justify-between mb-3 pt-3 border-t border-white/5">
                    <span className="text-[11px] text-white/50 font-medium">
                      Starting from
                    </span>
                    <div className="text-right">
                      <span className="text-base font-black text-brand-perk">
                        ₹{displayPrice}
                      </span>
                      <span className="text-[10px] text-white/50 font-medium ml-1">
                        /Person
                      </span>
                    </div>
                  </div>

                  {/* Next Available Tag */}
                  <div className="flex items-center justify-between text-[10px] mb-4">
                    <span className="text-white/40 uppercase font-black tracking-wider">
                      NEXT AVAILABLE:
                    </span>
                    <span className="text-brand-perk font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-perk animate-pulse" />
                      {pkg.nextAvailable}
                    </span>
                  </div>
                </div>
              </div>

              {/* View Menu Button (Bottom CTA) */}
              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => setActiveMenuPackage(pkg)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-brand-perk hover:bg-[#a6e546] text-[#14140F] font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-brand-perk/20 group-hover:shadow-brand-perk/40 active:scale-95 cursor-pointer"
                >
                  <Eye size={14} className="text-[#14140F]" />
                  <span>VIEW MENU</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredPackages.length === 0 && (
        <div className="text-center py-12 rounded-2xl bg-white/5 border border-white/10 p-6">
          <p className="text-white/70 text-sm mb-3">
            No packages match your selected filter criteria.
          </p>
          <button
            onClick={() => {
              setSelectedBudget(null);
              setSelectedFoodCategory(null);
            }}
            className="px-6 py-2.5 rounded-full bg-brand-perk hover:bg-[#a6e546] text-[#14140F] text-xs font-bold shadow-md cursor-pointer transition-all"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. FULL VIEW MENU MODAL */}
      {/* ======================================================== */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {activeMenuPackage && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseMenuModal}
                className="fixed inset-0 bg-black/85 backdrop-blur-md z-[200]"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed inset-0 z-[201] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
              <div className="relative w-full max-w-4xl bg-white dark:bg-[#14141B] border border-[#14140F]/15 dark:border-white/15 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col">
                
                {/* 1. Modal Top Header */}
                <div className="flex items-start justify-between p-5 sm:p-6 pb-4 border-b border-[#14140F]/10 dark:border-white/10 shrink-0 bg-[#F8FAF6] dark:bg-white/[0.02]">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <h3 className="text-xl sm:text-2xl font-black text-[#14140F] dark:text-white tracking-tight">
                        {activeMenuPackage.modalTitle || activeMenuPackage.title}
                      </h3>
                      <div
                        className={`w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 ${
                          activeMenuPackage.isVeg ? "border-green-500" : "border-red-600"
                        }`}
                        title={activeMenuPackage.isVeg ? "Pure Vegetarian" : "Non-Vegetarian"}
                      >
                        <div className={`w-2 h-2 rounded-full ${activeMenuPackage.isVeg ? "bg-green-500" : "bg-red-600"}`} />
                      </div>
                    </div>
                    <p className="text-xs text-[#4B5563] dark:text-white/60 font-medium">
                      {activeMenuPackage.breakdown}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseMenuModal}
                    className="w-9 h-9 rounded-full bg-[#14140F]/5 hover:bg-[#14140F]/10 dark:bg-white/5 dark:hover:bg-white/15 border border-[#14140F]/15 dark:border-white/15 text-[#14140F]/80 dark:text-white/80 hover:text-[#14140F] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label="Close modal"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* 2. Modal Scrollable Body */}
                <div className="p-5 sm:p-6 overflow-y-auto space-y-8 flex-1">
                  
                  {/* Hero Section */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center p-4 sm:p-5 bg-gradient-to-br from-[#F4F8EE] to-[#FAFAFA] dark:from-white/[0.04] dark:to-transparent rounded-2xl border border-[#14140F]/10 dark:border-white/10">
                        {/* Box Photo */}
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(0)}
                          className="md:col-span-5 relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg dark:shadow-2xl border border-[#14140F]/10 dark:border-white/10 group cursor-zoom-in text-left"
                          aria-label={`View ${activeMenuPackage.modalTitle || activeMenuPackage.title} photo`}
                        >
                          <img
                            src={activeMenuPackage.image}
                            alt={activeMenuPackage.modalTitle || activeMenuPackage.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                          <div data-preserve-dark="true" className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all pointer-events-none">
                            <ZoomIn size={14} />
                          </div>
                          <div data-preserve-dark="true" className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[11px] font-bold text-white flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-brand-perk" />
                            <span>{selectedServiceName}</span>
                          </div>
                        </button>

                        {/* Title & Description & Dish Preview */}
                        <div className="md:col-span-7 flex flex-col justify-center">
                          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                            <span className="text-brand-perk">
                              {(activeMenuPackage.modalTitle || activeMenuPackage.title).split(" ")[0]}
                            </span>{" "}
                            {(activeMenuPackage.modalTitle || activeMenuPackage.title).split(" ").slice(1).join(" ")}
                          </h2>

                          <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-3">
                            A curated delicious experience crafted with the finest ingredients for your special occasion.
                          </p>

                          {/* Price Tag matching reference */}
                          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 w-fit mb-4">
                            <span className="text-xs sm:text-sm font-bold text-white/80">Price:</span>
                            <span className="text-base sm:text-lg font-black text-brand-perk">
                              ₹{isVegOnly ? activeMenuPackage.priceVeg : activeMenuPackage.price}
                            </span>
                            <span className="text-xs text-white/50">/person</span>
                          </div>

                          {/* Thumbnail Strip */}
                          <div>
                            <div className="text-[10px] font-black text-white/40 uppercase tracking-wider mb-2">
                              Curated Selection Preview
                            </div>
                            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                              {allDishes.map((dish, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() => setLightboxIndex(i + 1)}
                                  className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 border border-[#14140F]/10 dark:border-white/15 shadow-sm relative group cursor-zoom-in"
                                  title={`Preview ${dish}`}
                                  aria-label={`Preview ${dish}`}
                                >
                                  <img
                                    src={getDishImage(dish)}
                                    alt={dish}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Course Breakdown with 2-Column Cards */}
                      <div className="space-y-6">
                        {activeMenuPackage.menu.customSections ? (
                          activeMenuPackage.menu.customSections.map((section, sIdx) => (
                            <div key={sIdx}>
                              <div className="flex items-center gap-3 mb-3">
                                <h4 className="text-xs font-black tracking-wider uppercase text-brand-perk shrink-0">
                                  {section.title}
                                </h4>
                                <div className="h-px bg-white/10 flex-1" />
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {section.items.map((item, idx) => renderDishCard(item, idx))}
                              </div>
                            </div>
                          ))
                        ) : (
                          <>
                            {/* Mains */}
                            {activeMenuPackage.menu.mains.length > 0 && (
                              <div>
                                <div className="flex items-center gap-3 mb-3">
                                  <h4 className="text-xs font-black tracking-wider uppercase text-brand-perk shrink-0">
                                    MAINS ({activeMenuPackage.menu.mains.length} items)
                                  </h4>
                                  <div className="h-px bg-white/10 flex-1" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {activeMenuPackage.menu.mains.map((item, idx) => renderDishCard(item, idx))}
                                </div>
                              </div>
                            )}

                            {/* Bread / Rice */}
                            {activeMenuPackage.menu.riceBreads.length > 0 && (
                              <div>
                                <div className="flex items-center gap-3 mb-3">
                                  <h4 className="text-xs font-black tracking-wider uppercase text-brand-perk shrink-0">
                                    BREAD / RICE ({activeMenuPackage.menu.riceBreads.length} items)
                                  </h4>
                                  <div className="h-px bg-white/10 flex-1" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {activeMenuPackage.menu.riceBreads.map((item, idx) => renderDishCard(item, idx))}
                                </div>
                              </div>
                            )}

                            {/* Starters */}
                            {activeMenuPackage.menu.starters.length > 0 && (
                              <div>
                                <div className="flex items-center gap-3 mb-3">
                                  <h4 className="text-xs font-black tracking-wider uppercase text-brand-perk shrink-0">
                                    STARTERS ({activeMenuPackage.menu.starters.length} items)
                                  </h4>
                                  <div className="h-px bg-white/10 flex-1" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {activeMenuPackage.menu.starters.map((item, idx) => renderDishCard(item, idx))}
                                </div>
                              </div>
                            )}

                            {/* Live Station */}
                            {activeMenuPackage.menu.liveStation.length > 0 && (
                              <div>
                                <div className="flex items-center gap-3 mb-3">
                                  <h4 className="text-xs font-black tracking-wider uppercase text-brand-perk shrink-0">
                                    LIVE COUNTERS ({activeMenuPackage.menu.liveStation.length} items)
                                  </h4>
                                  <div className="h-px bg-white/10 flex-1" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {activeMenuPackage.menu.liveStation.map((item, idx) => renderDishCard(item, idx, true))}
                                </div>
                              </div>
                            )}

                            {/* Desserts */}
                            {activeMenuPackage.menu.desserts.length > 0 && (
                              <div>
                                <div className="flex items-center gap-3 mb-3">
                                  <h4 className="text-xs font-black tracking-wider uppercase text-brand-perk shrink-0">
                                    DESSERTS ({activeMenuPackage.menu.desserts.length} items)
                                  </h4>
                                  <div className="h-px bg-white/10 flex-1" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {activeMenuPackage.menu.desserts.map((item, idx) => renderDishCard(item, idx))}
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      {/* Customer Videos */}
                      <div className="mt-8 pt-6 border-t border-white/10">
                        <div className="mb-4">
                          <h3 className="text-lg sm:text-xl font-black text-white">
                            Customer videos
                          </h3>
                          <p className="text-xs text-white/60 mt-0.5">
                            Real customers sharing their The Vibe House experience
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          {[
                            {
                              title: "Shubham's 30th Birthday",
                              event: "50 Guests • VibeBox+Live",
                              poster: "/shubham-event-poster.jpg",
                              src: "/shubham-event.mp4",
                            },
                            {
                              title: "Ramya's Housewarming",
                              event: "35 Guests • Live Chaat",
                              poster: "/testimonial-ramya-poster.jpg",
                              src: "/shubham-event.mp4",
                            },
                            {
                              title: "Corporate Tech Summit",
                              event: "80 Guests • Asian Mains",
                              poster: "/vibe-reel-poster.jpg",
                              src: "/vibe-reel.mp4",
                            },
                          ].map((video, idx) => (
                            <div
                              key={idx}
                              data-preserve-dark="true"
                              className="group relative rounded-2xl overflow-hidden aspect-[9/13] bg-black border border-[#14140F]/10 dark:border-white/10 shadow-lg"
                            >
                              <video
                                src={video.src}
                                poster={video.poster}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                muted
                                playsInline
                                loop
                                onMouseEnter={(e) => e.currentTarget.play()}
                                onMouseLeave={(e) => {
                                  e.currentTarget.pause();
                                  e.currentTarget.currentTime = 0;
                                }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-brand-perk group-hover:text-[#14140F] transition-colors pointer-events-none">
                                <Play size={13} className="fill-current ml-0.5" />
                              </div>
                              <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                                <h5 className="text-xs font-bold text-white group-hover:text-brand-perk transition-colors">
                                  {video.title}
                                </h5>
                                <p className="text-[10px] text-white/60">
                                  {video.event}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                </div>

                {/* 4. Sticky Bottom Bar */}
                <div className="p-4 sm:p-5 bg-white/95 dark:bg-[#101016]/95 backdrop-blur-md border-t border-[#14140F]/10 dark:border-white/10 shadow-[0_-8px_25px_rgba(0,0,0,0.06)] dark:shadow-none flex flex-col items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#14140F]/90 dark:text-white/90">
                    <span role="img" aria-label="diya">🪔</span>
                    <span>Add extra sweets or swap dishes in the next step</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const pkg = activeMenuPackage;
                      handleCloseMenuModal();
                      setBookingPackage(pkg);
                    }}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-8 rounded-full bg-brand-perk hover:bg-[#a6e546] text-[#14140F] font-black text-sm sm:text-base tracking-wide transition-all shadow-xl shadow-brand-perk/25 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <span>Customize Menu and Get Price</span>
                    <PlusSquare size={18} strokeWidth={2.5} className="text-[#14140F]" />
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body
    )}

      {/* ======================================================== */}
      {/* 5B. IMAGE LIGHTBOX POPUP MODAL                           */}
      {/* ======================================================== */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {lightboxIndex !== null && lightboxGallery[lightboxIndex] && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-md z-[250]"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="fixed inset-0 z-[251] flex items-center justify-center p-4 sm:p-6 pointer-events-none"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="pointer-events-auto relative w-full max-w-lg bg-white dark:bg-[#16161D] border border-[#14140F]/15 dark:border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#14140F]/10 dark:border-white/10 bg-[#F8FAF6] dark:bg-white/[0.02]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 ${
                          lightboxGallery[lightboxIndex].isVeg ? "border-green-500" : "border-red-600"
                        }`}
                        title={lightboxGallery[lightboxIndex].isVeg ? "Vegetarian" : "Non-Vegetarian"}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            lightboxGallery[lightboxIndex].isVeg ? "bg-green-500" : "bg-red-600"
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base font-black text-[#14140F] dark:text-white truncate">
                          {lightboxGallery[lightboxIndex].title}
                        </h4>
                        <p className="text-[11px] text-[#4B5563] dark:text-white/60 truncate">
                          {lightboxGallery[lightboxIndex].subtitle} &bull; {lightboxIndex + 1} / {lightboxGallery.length}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      className="w-9 h-9 rounded-full bg-[#14140F]/5 hover:bg-[#14140F]/10 dark:bg-white/5 dark:hover:bg-white/15 border border-[#14140F]/15 dark:border-white/15 text-[#14140F]/80 dark:text-white/80 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      aria-label="Close image popup"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Image Preview Area */}
                  <div className="relative bg-[#F3F4F6] dark:bg-[#0D0D11] h-[280px] sm:h-[340px] flex items-center justify-center p-4 sm:p-6">
                    <img
                      src={lightboxGallery[lightboxIndex].src}
                      alt={lightboxGallery[lightboxIndex].title}
                      className={
                        lightboxIndex === 0
                          ? "w-full h-full rounded-2xl object-cover shadow-md"
                          : "w-56 h-56 sm:w-64 sm:h-64 rounded-2xl object-cover shadow-lg border border-[#14140F]/10 dark:border-white/10"
                      }
                    />

                    {lightboxGallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIndex((prev) =>
                              prev === null ? null : (prev - 1 + lightboxGallery.length) % lightboxGallery.length
                            )
                          }
                          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white dark:bg-black/70 dark:hover:bg-black border border-[#14140F]/15 dark:border-white/20 text-[#14140F] dark:text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
                          aria-label="Previous image"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIndex((prev) =>
                              prev === null ? null : (prev + 1) % lightboxGallery.length
                            )
                          }
                          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white dark:bg-black/70 dark:hover:bg-black border border-[#14140F]/15 dark:border-white/20 text-[#14140F] dark:text-white flex items-center justify-center shadow-lg transition-all cursor-pointer"
                          aria-label="Next image"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ======================================================== */}
      {/* 6. BUDGET & FILTER POPUP MODAL (Dark Luxury Website Theme) */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isFilterModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterModalOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-[140]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 25 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed inset-0 z-[141] flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full max-w-4xl bg-[#16161D] text-white rounded-3xl shadow-2xl shadow-black/90 overflow-hidden flex flex-col border border-white/15">
                
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-[#16161D]">
                  <div className="flex items-baseline gap-2.5">
                    <h3 className="text-2xl font-black tracking-tight text-white">
                      Filters
                    </h3>
                    <span className="text-sm font-semibold text-white/50">
                      ({filteredPackages.length} Packages)
                    </span>
                  </div>

                  <button
                    onClick={() => setIsFilterModalOpen(false)}
                    className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-white/70 hover:text-white flex items-center justify-center transition-colors"
                    aria-label="Close filters"
                  >
                    <X size={18} strokeWidth={2.5} />
                  </button>
                </div>

                {/* 2-Column Body */}
                <div className="flex min-h-[360px] bg-[#141419]">
                  
                  {/* Left Column Tabs */}
                  <div className="w-1/3 min-w-[210px] border-r border-white/10 py-3 bg-[#101015]">
                    {[
                      { id: "service", label: "Service", count: selectedServiceOption ? 1 : 0 },
                      { id: "venue", label: "Venue", count: selectedVenue ? 1 : 0 },
                      { id: "budget", label: "Budget", count: selectedBudget ? 1 : 0 },
                      { id: "category", label: "Category", count: selectedFoodCategory ? 1 : 0 },
                    ].map((tab) => {
                      const isActive = activeFilterTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveFilterTab(tab.id as FilterTab)}
                          className={`w-full flex items-center justify-between px-8 py-4 text-sm text-left transition-colors cursor-pointer ${
                            isActive
                              ? "bg-brand-perk/15 text-brand-perk font-black border-l-2 border-brand-perk"
                              : "text-white/70 hover:text-white hover:bg-white/5 font-medium border-l-2 border-transparent"
                          }`}
                        >
                          <span>{tab.label}</span>
                          {tab.count > 0 && (
                            <span className="w-5 h-5 rounded-full bg-brand-perk text-[#14140F] text-[11px] font-black flex items-center justify-center shadow-md shadow-brand-perk/30">
                              {tab.count}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Column Content */}
                  <div className="flex-1 p-8 bg-[#16161D]">
                    {activeFilterTab === "budget" && (
                      <div>
                        <h4 className="text-lg font-black text-white mb-5">Budget</h4>
                        <div className="flex flex-wrap gap-3">
                          {[
                            { id: "under-500", label: "Under ₹500" },
                            { id: "500-650", label: "₹500 - ₹650" },
                            { id: "650+", label: "₹650+" },
                          ].map((b) => {
                            const isSelected = selectedBudget === b.id;
                            return (
                              <button
                                key={b.id}
                                onClick={() => setSelectedBudget(isSelected ? null : b.id)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                                  isSelected
                                    ? "bg-brand-perk text-[#14140F] border-brand-perk font-bold shadow-[0_4px_15px_rgba(190,255,80,0.3)]"
                                    : "bg-white/5 text-white/80 border-white/15 hover:bg-white/10 hover:border-white/30"
                                }`}
                              >
                                {b.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeFilterTab === "service" && (
                      <div>
                        <h4 className="text-lg font-black text-white mb-5">Service</h4>
                        <div className="flex flex-wrap gap-3">
                          {[
                            "Snackbox & Platter",
                            "The Vibe Box",
                            "The Vibe Box + Live",
                            "The Vibe Buffet",
                          ].map((s) => {
                            const isSelected = selectedServiceOption === s;
                            return (
                              <button
                                key={s}
                                onClick={() => setSelectedServiceOption(s)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                                  isSelected
                                    ? "bg-brand-perk text-[#14140F] border-brand-perk font-bold shadow-[0_4px_15px_rgba(190,255,80,0.3)]"
                                    : "bg-white/5 text-white/80 border-white/15 hover:bg-white/10 hover:border-white/30"
                                }`}
                              >
                                {s}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeFilterTab === "venue" && (
                      <div>
                        <h4 className="text-lg font-black text-white mb-5">Venue</h4>
                        <div className="flex flex-wrap gap-3">
                          {[
                            { id: "home", label: "Home" },
                            { id: "office", label: "Office / Co-working" },
                            { id: "society", label: "Society Clubhouse" },
                            { id: "outdoor", label: "Outdoor / Lawn" },
                            { id: "banquet", label: "Banquet Hall" },
                          ].map((v) => {
                            const isSelected = selectedVenue === v.id;
                            return (
                              <button
                                key={v.id}
                                onClick={() => setSelectedVenue(v.id)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                                  isSelected
                                    ? "bg-brand-perk text-[#14140F] border-brand-perk font-bold shadow-[0_4px_15px_rgba(190,255,80,0.3)]"
                                    : "bg-white/5 text-white/80 border-white/15 hover:bg-white/10 hover:border-white/30"
                                }`}
                              >
                                {v.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeFilterTab === "category" && (
                      <div>
                        <h4 className="text-lg font-black text-white mb-5">Category</h4>
                        <div className="flex flex-wrap gap-2.5 max-h-[50vh] overflow-y-auto pr-2">
                          {CATEGORY_OPTIONS.map((c) => {
                            const isSelected = selectedFoodCategory === c.id;
                            return (
                              <button
                                key={c.id}
                                onClick={() => setSelectedFoodCategory(isSelected ? null : c.id)}
                                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer whitespace-nowrap ${
                                  isSelected
                                    ? "bg-brand-perk text-[#14140F] border-brand-perk font-bold shadow-[0_4px_15px_rgba(190,255,80,0.3)]"
                                    : "bg-white/5 text-white/80 border-white/15 hover:bg-white/10 hover:border-white/30"
                                }`}
                              >
                                {c.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-8 py-5 border-t border-white/10 bg-[#101015]">
                  <button
                    onClick={() => {
                      setSelectedBudget(null);
                      setSelectedFoodCategory(null);
                      setSelectedVenue("home");
                    }}
                    className="text-sm font-bold text-white/50 hover:text-white transition-colors cursor-pointer"
                  >
                    Clear All
                  </button>

                  <button
                    onClick={() => setIsFilterModalOpen(false)}
                    className="px-9 py-2.5 rounded-full bg-brand-perk hover:bg-[#a6e546] text-[#14140F] text-sm font-bold transition-all shadow-lg shadow-brand-perk/25 active:scale-95 cursor-pointer"
                  >
                    Done
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
