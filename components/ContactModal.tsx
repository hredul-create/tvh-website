"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  Check,
  Search,
  Pencil,
  ArrowLeft,
} from "lucide-react";

export interface Event360CatalogItem {
  id: string;
  category: string;
  title: string;
  vendor: string;
  tagType?: string;
  tagLabel?: string;
  priceText: string;
  numericPrice: number;
  unitText?: string;
  image: string;
  caption?: string;
  customisationNote?: string;
  description?: string;
  features?: string[];
}

export interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic?: string;
  initialSelectedLiveServices?: string[];
  additionalNotes?: string;
  hideAddonServices?: boolean;
  catalogItems?: Event360CatalogItem[];
  allCatalogItems?: Event360CatalogItem[];
  onRemoveCatalogItem?: (id: string) => void;
  onAddCatalogItem?: (item: Event360CatalogItem) => void;
}

type ModalStep = "select_event" | "get_price" | "payment";

interface DishItem {
  id: string;
  name: string;
  category: "starter" | "main" | "bread_rice" | "dessert";
  image: string;
  isVeg: boolean;
  quantity: number;
  unit: "pcs" | "kg" | "portion";
}

interface LiveServiceItem {
  id: string;
  title: string;
  image: string;
  price: number;
  priceDisplay?: string;
}

const INITIAL_DISHES: DishItem[] = [
  // Starters
  {
    id: "crispy-corn",
    name: "Crispy Corn Salt & Pepper",
    category: "starter",
    image: "/catalog/food-live-chaat.jpg",
    isVeg: true,
    quantity: 200,
    unit: "pcs",
  },
  {
    id: "dry-paneer-chilly",
    name: "Dry Paneer Chilly",
    category: "starter",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 20,
    unit: "pcs",
  },
  // Main course
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    category: "main",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  {
    id: "dal-makhani",
    name: "Dal Makhani",
    category: "main",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  {
    id: "aloo-gobi",
    name: "Aloo Gobi Tamatari",
    category: "main",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.0,
    unit: "kg",
  },
  // Bread, Rice & Noodles
  {
    id: "poori",
    name: "Poori",
    category: "bread_rice",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 40,
    unit: "pcs",
  },
  {
    id: "jeera-rice",
    name: "Jeera Rice",
    category: "bread_rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  // Dessert & Accompaniments
  {
    id: "gulab-jamun",
    name: "Gulab Jamun with Rabri",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 20,
    unit: "pcs",
  },
  {
    id: "green-salad-raita",
    name: "Green Salad & Boondi Raita",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.0,
    unit: "kg",
  },
];

const AVAILABLE_EXTRA_DISHES: DishItem[] = [
  // Starters
  {
    id: "veg-sheek-kebab",
    name: "Veg Sheek Kebab",
    category: "starter",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 20,
    unit: "pcs",
  },
  {
    id: "french-fries",
    name: "Crispy French Fries",
    category: "starter",
    image: "/3d-elements/french_fries_3d.png",
    isVeg: true,
    quantity: 1.0,
    unit: "kg",
  },
  {
    id: "paneer-tikka",
    name: "Tandoori Paneer Tikka",
    category: "starter",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 25,
    unit: "pcs",
  },
  {
    id: "spring-rolls",
    name: "Crispy Veg Spring Rolls",
    category: "starter",
    image: "/catalog/food-live-chaat.jpg",
    isVeg: true,
    quantity: 20,
    unit: "pcs",
  },
  {
    id: "hara-bhara-kebab",
    name: "Hara Bhara Kebab",
    category: "starter",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 20,
    unit: "pcs",
  },
  {
    id: "honey-chilli-potato",
    name: "Honey Chilli Potato",
    category: "starter",
    image: "/3d-elements/french_fries_3d.png",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },

  // Main course
  {
    id: "chole-masala",
    name: "Amritsari Pindi Chole",
    category: "main",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  {
    id: "kadai-paneer",
    name: "Kadai Paneer",
    category: "main",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  {
    id: "dal-tadka",
    name: "Yellow Dal Tadka",
    category: "main",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  {
    id: "malai-kofta",
    name: "Shahi Malai Kofta",
    category: "main",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  {
    id: "mix-veg",
    name: "Subz Diwani Handi (Mix Veg)",
    category: "main",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },

  // Bread, Rice & Noodles
  {
    id: "veg-biryani",
    name: "Dum Awadhi Veg Biryani",
    category: "bread_rice",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 2.0,
    unit: "kg",
  },
  {
    id: "butter-naan",
    name: "Garlic Butter Naan",
    category: "bread_rice",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 30,
    unit: "pcs",
  },
  {
    id: "tandoori-roti",
    name: "Tandoori Butter Roti",
    category: "bread_rice",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 30,
    unit: "pcs",
  },
  {
    id: "veg-hakka-noodles",
    name: "Veg Hakka Noodles",
    category: "bread_rice",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },
  {
    id: "fried-rice",
    name: "Veg Fried Rice",
    category: "bread_rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.5,
    unit: "kg",
  },

  // Dessert & Accompaniments
  {
    id: "rasmalai",
    name: "Kesari Rasmalai",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 20,
    unit: "pcs",
  },
  {
    id: "moong-dal-halwa",
    name: "Desi Ghee Moong Dal Halwa",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 1.0,
    unit: "kg",
  },
  {
    id: "kulfi-falooda",
    name: "Royal Kulfi Falooda",
    category: "dessert",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&auto=format&fit=crop&q=80",
    isVeg: true,
    quantity: 15,
    unit: "pcs",
  },
  {
    id: "brownie-icecream",
    name: "Sizzling Brownie with Ice Cream",
    category: "dessert",
    image: "/catalog/food-dessert-station.jpg",
    isVeg: true,
    quantity: 15,
    unit: "pcs",
  },
];

const LIVE_SERVICES: LiveServiceItem[] = [
  {
    id: "addon-serves",
    title: "Serves",
    image: "/hero-carousel/catering.jpg",
    price: 1499,
    priceDisplay: "Starts @ ₹1,499",
  },
  {
    id: "addon-decor",
    title: "Decor",
    image: "/catalog/decor-shimmer-stage.jpg",
    price: 8999,
    priceDisplay: "Starts @ ₹8,999",
  },
  {
    id: "addon-cake",
    title: "Cake",
    image: "/catalog/cake-chocolate-truffle.jpg",
    price: 4999,
    priceDisplay: "Starts @ ₹4,999",
  },
  {
    id: "addon-photography",
    title: "Photography",
    image: "/catalog/media-candid-photo.jpg",
    price: 4999,
    priceDisplay: "Starts @ ₹4,999",
  },
];

const CATALOG_CATEGORIES_CONFIG = [
  { id: "buffet", label: "Buffet & Live Counters" },
  { id: "decor", label: "Décor" },
  { id: "cakes", label: "Cakes" },
  { id: "photo", label: "Photo & Video" },
  { id: "gifts", label: "Return Gifts" },
];

export default function ContactModal({
  isOpen,
  onClose,
  topic,
  initialSelectedLiveServices,
  additionalNotes,
  hideAddonServices,
  catalogItems,
  allCatalogItems,
  onRemoveCatalogItem,
  onAddCatalogItem,
}: ContactModalProps) {
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState<ModalStep>("select_event");

  const isCatalogMode = Boolean(catalogItems !== undefined && hideAddonServices);

  // Step 1: Form state
  const [form, setForm] = useState({
    city: "Bangalore",
    occasion: "Pooja @ Home",
    date: "",
    deliveryTime: "",
    vegGuests: "10",
    nonVegGuests: "0",
    message: topic || "Catering Package Customization",
  });

  // Step 2: Customization state
  const [dishes, setDishes] = useState<DishItem[]>(INITIAL_DISHES);
  const [selectedLiveServices, setSelectedLiveServices] = useState<string[]>(
    initialSelectedLiveServices || []
  );
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    starter: false,
    main: true,
    bread_rice: true,
    dessert: false,
    live_services: true,
  });
  const [addDishCategory, setAddDishCategory] = useState<string | null>(null);
  const [dishSearchQueries, setDishSearchQueries] = useState<Record<string, string>>({
    starter: "",
    main: "",
    bread_rice: "",
    dessert: "",
  });

  // Catalog mode customization state
  const [catalogExpandedSections, setCatalogExpandedSections] = useState<Record<string, boolean>>({
    buffet: true,
    decor: true,
    cakes: true,
    photo: true,
    gifts: true,
  });
  const [catalogSearchQueries, setCatalogSearchQueries] = useState<Record<string, string>>({
    buffet: "",
    decor: "",
    cakes: "",
    photo: "",
    gifts: "",
  });
  const [addCatalogCategory, setAddCatalogCategory] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && isCatalogMode && catalogItems) {
      const newExpanded: Record<string, boolean> = {};
      CATALOG_CATEGORIES_CONFIG.forEach((cat) => {
        const hasItems = catalogItems.some((item) => item.category === cat.id);
        newExpanded[cat.id] = hasItems;
      });
      const anyOpen = Object.values(newExpanded).some(Boolean);
      if (!anyOpen) {
        newExpanded["decor"] = true;
      }
      setCatalogExpandedSections((prev) => ({ ...prev, ...newExpanded }));
    }
  }, [isOpen, isCatalogMode, catalogItems]);

  const toggleCatalogSection = (catId: string) => {
    setCatalogExpandedSections((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  // Date picker state
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => new Date());
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Update form message when topic changes
  useEffect(() => {
    if (topic) {
      setForm((prev) => ({ ...prev, message: topic }));
    }
  }, [topic]);

  // Reset to step 1 and sync initial add-ons when modal is reopened
  useEffect(() => {
    if (isOpen) {
      setCurrentStep("select_event");
      if (initialSelectedLiveServices && initialSelectedLiveServices.length > 0) {
        setSelectedLiveServices(initialSelectedLiveServices);
      }
    }
  }, [isOpen, initialSelectedLiveServices]);

  // Close calendar popover on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setIsCalendarOpen(false);
      }
    };
    if (isCalendarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCalendarOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Total guest count
  const totalGuests = Math.max(1, (Number(form.vegGuests) || 0) + (Number(form.nonVegGuests) || 0));

  // Pricing calculations
  const topicPriceMatch = topic?.match(/₹(\d+)/);
  const baseRatePerGuest = topicPriceMatch ? parseInt(topicPriceMatch[1], 10) : 449;
  const foodSubtotal = baseRatePerGuest * totalGuests;
  const liveServicesTotal = selectedLiveServices.reduce((sum, sId) => {
    const s = LIVE_SERVICES.find((item) => item.id === sId);
    return sum + (s?.price || 0);
  }, 0);

  const catalogTotal = (catalogItems || []).reduce((acc, item) => {
    if (item.unitText?.includes("/ plate") || item.category === "buffet") {
      return acc + item.numericPrice * totalGuests;
    }
    return acc + item.numericPrice;
  }, 0);

  const grandTotal = isCatalogMode
    ? catalogTotal
    : foodSubtotal + (hideAddonServices ? 0 : liveServicesTotal);

  // Calendar calculations
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const viewYear = viewDate.getFullYear();
  const viewMonth = viewDate.getMonth();

  const minMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const currentViewMonthStart = new Date(viewYear, viewMonth, 1);
  const canGoPrev = currentViewMonthStart > minMonth;

  const handlePrevMonth = () => {
    if (canGoPrev) {
      setViewDate(new Date(viewYear, viewMonth - 1, 1));
    }
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewYear, viewMonth + 1, 1));
  };

  const handleSelectDate = (day: number) => {
    const selected = new Date(viewYear, viewMonth, day);
    const yyyy = selected.getFullYear();
    const mm = String(selected.getMonth() + 1).padStart(2, "0");
    const dd = String(selected.getDate()).padStart(2, "0");
    setForm((prev) => ({ ...prev, date: `${yyyy}-${mm}-${dd}` }));
    setIsCalendarOpen(false);
  };

  const handleQuickSelect = (daysOffset: number) => {
    const target = new Date();
    target.setDate(target.getDate() + daysOffset);
    target.setHours(0, 0, 0, 0);
    const yyyy = target.getFullYear();
    const mm = String(target.getMonth() + 1).padStart(2, "0");
    const dd = String(target.getDate()).padStart(2, "0");
    setForm((prev) => ({ ...prev, date: `${yyyy}-${mm}-${dd}` }));
    setViewDate(new Date(target.getFullYear(), target.getMonth(), 1));
    setIsCalendarOpen(false);
  };

  const handleWeekendSelect = () => {
    const target = new Date();
    const dayOfWeek = target.getDay();
    const daysUntilSaturday = (6 - dayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + daysUntilSaturday);
    target.setHours(0, 0, 0, 0);
    const yyyy = target.getFullYear();
    const mm = String(target.getMonth() + 1).padStart(2, "0");
    const dd = String(target.getDate()).padStart(2, "0");
    setForm((prev) => ({ ...prev, date: `${yyyy}-${mm}-${dd}` }));
    setViewDate(new Date(target.getFullYear(), target.getMonth(), 1));
    setIsCalendarOpen(false);
  };

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return "Select a date";
    try {
      const [y, m, d] = dateStr.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      return date.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Accordion toggle
  const toggleSection = (sec: string) => {
    setExpandedSections((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  // Quantity updates
  const updateQuantity = (id: string, delta: number) => {
    setDishes((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        if (d.unit === "pcs") {
          const nextQty = Math.max(5, d.quantity + delta * 5);
          return { ...d, quantity: nextQty };
        } else {
          const nextQty = Math.max(0.5, Number((d.quantity + delta * 0.5).toFixed(1)));
          return { ...d, quantity: nextQty };
        }
      })
    );
  };

  const removeDish = (id: string) => {
    setDishes((prev) => prev.filter((d) => d.id !== id));
  };

  const addDish = (dish: DishItem) => {
    const existing = dishes.find((d) => d.id === dish.id);
    if (existing) {
      updateQuantity(dish.id, 1);
    } else {
      setDishes((prev) => [...prev, dish]);
    }
    setAddDishCategory(null);
  };

  const getCategoryDefaultImage = (cat: string) => {
    switch (cat) {
      case "starter":
        return "/catalog/food-live-chaat.jpg";
      case "main":
        return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=80";
      case "bread_rice":
        return "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=80";
      case "dessert":
        return "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=200&auto=format&fit=crop&q=80";
      default:
        return "/catalog/food-live-chaat.jpg";
    }
  };

  const handleAddCustomDish = (cat: string, name: string) => {
    if (!name.trim()) return;
    const isPcs = cat === "bread_rice" || cat === "starter" || cat === "dessert";
    const newDish: DishItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: name.trim(),
      category: cat as any,
      image: getCategoryDefaultImage(cat),
      isVeg: true,
      quantity: isPcs ? 20 : 1.5,
      unit: isPcs ? "pcs" : "kg",
    };
    setDishes((prev) => [...prev, newDish]);
    setDishSearchQueries((prev) => ({ ...prev, [cat]: "" }));
    setAddDishCategory(null);
  };

  const renderSearchCourseInput = (
    category: "starter" | "main" | "bread_rice" | "dessert",
    categoryLabel: string
  ) => {
    const query = (dishSearchQueries[category] || "").trim().toLowerCase();
    const isCategoryOpen = addDishCategory === category;
    const filteredAvailable = AVAILABLE_EXTRA_DISHES.filter(
      (d) => d.category === category && (!query || d.name.toLowerCase().includes(query))
    );

    return (
      <div className="space-y-2">
        {/* Search & Typing Input Bar */}
        <div
          className={`w-full flex items-center justify-between gap-2.5 py-2 px-3.5 rounded-xl bg-white/5 border transition-all ${
            isCategoryOpen
              ? "border-brand-perk ring-1 ring-brand-perk/40 bg-white/[0.08]"
              : "border-white/10 hover:border-brand-perk/40"
          }`}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Search size={14} className="text-brand-perk shrink-0" />
            <input
              type="text"
              value={dishSearchQueries[category] || ""}
              onChange={(e) => {
                const val = e.target.value;
                setDishSearchQueries((prev) => ({ ...prev, [category]: val }));
                setAddDishCategory(category);
              }}
              onFocus={() => setAddDishCategory(category)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (filteredAvailable.length > 0) {
                    addDish(filteredAvailable[0]);
                    setDishSearchQueries((prev) => ({ ...prev, [category]: "" }));
                  } else if (dishSearchQueries[category]?.trim()) {
                    handleAddCustomDish(category, dishSearchQueries[category]!.trim());
                  }
                }
              }}
              placeholder={`Add more ${categoryLabel}`}
              className="w-full bg-transparent text-white placeholder:text-brand-perk/90 font-semibold text-xs focus:outline-none cursor-text"
            />
          </div>
          {dishSearchQueries[category] ? (
            <button
              type="button"
              onClick={() => {
                setDishSearchQueries((prev) => ({ ...prev, [category]: "" }));
              }}
              className="text-white/40 hover:text-white text-xs px-1 cursor-pointer shrink-0"
              title="Clear search"
            >
              ✕
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setAddDishCategory(isCategoryOpen ? null : category)}
              className="text-white/40 hover:text-brand-perk text-[11px] shrink-0 cursor-pointer select-none transition-colors"
            >
              click here to select
            </button>
          )}
        </div>

        {/* Live Filtered Dropdown */}
        {isCategoryOpen && (
          <div className="p-2.5 rounded-xl bg-[#1B1B26] border border-brand-perk/30 space-y-2 shadow-2xl">
            <div className="flex items-center justify-between px-1 pb-1 border-b border-white/10 text-[11px] text-white/50">
              <span>
                {query
                  ? `Matching ${filteredAvailable.length} item${filteredAvailable.length === 1 ? "" : "s"}`
                  : `Select or search ${categoryLabel}`}
              </span>
              <button
                type="button"
                onClick={() => setAddDishCategory(null)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
              {filteredAvailable.map((dish) => {
                const isAlreadyAdded = dishes.some((d) => d.id === dish.id);
                return (
                  <div
                    key={dish.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 text-xs text-white transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-9 h-9 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                          <span className="font-semibold truncate">{dish.name}</span>
                        </div>
                        <span className="text-[10px] text-white/50">
                          {dish.quantity} {dish.unit} portion
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addDish(dish);
                        setDishSearchQueries((prev) => ({ ...prev, [category]: "" }));
                      }}
                      className={`px-3 py-1 rounded-md font-bold text-[11px] cursor-pointer transition-colors shrink-0 ${
                        isAlreadyAdded
                          ? "bg-white/10 text-white/70 hover:bg-white/20"
                          : "bg-brand-perk text-[#14140F] hover:bg-white"
                      }`}
                    >
                      {isAlreadyAdded ? "+ Add More" : "+ Add"}
                    </button>
                  </div>
                );
              })}

              {/* Custom item button if user typed custom text */}
              {dishSearchQueries[category]?.trim() && (
                <div className="flex items-center justify-between p-2 rounded-lg bg-brand-perk/10 border border-brand-perk/30 text-xs text-white">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-brand-perk font-bold">✨</span>
                    <span className="truncate">
                      Add custom &ldquo;
                      <span className="text-brand-perk font-semibold">
                        {dishSearchQueries[category]!.trim()}
                      </span>
                      &rdquo;
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleAddCustomDish(category, dishSearchQueries[category]!.trim())
                    }
                    className="px-2.5 py-1 rounded-md bg-brand-perk text-[#14140F] font-bold text-[11px] cursor-pointer hover:bg-white transition-colors shrink-0"
                  >
                    + Add Custom
                  </button>
                </div>
              )}

              {filteredAvailable.length === 0 && !dishSearchQueries[category]?.trim() && (
                <div className="text-center py-3 text-white/40 text-xs">
                  No items available. Type to add custom item!
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSearchCatalogInput = (catId: string, catLabel: string) => {
    const query = (catalogSearchQueries[catId] || "").trim().toLowerCase();
    const isCategoryOpen = addCatalogCategory === catId;
    const availableItems = (allCatalogItems || []).filter(
      (item) =>
        item.category === catId &&
        (!query ||
          item.title.toLowerCase().includes(query) ||
          item.vendor.toLowerCase().includes(query))
    );

    return (
      <div className="space-y-2">
        <div
          className={`w-full flex items-center justify-between gap-2.5 py-2 px-3.5 rounded-xl bg-white/5 border transition-all ${
            isCategoryOpen
              ? "border-brand-perk ring-1 ring-brand-perk/40 bg-white/[0.08]"
              : "border-white/10 hover:border-brand-perk/40"
          }`}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Search size={14} className="text-brand-perk shrink-0" />
            <input
              type="text"
              value={catalogSearchQueries[catId] || ""}
              onChange={(e) => {
                const val = e.target.value;
                setCatalogSearchQueries((prev) => ({ ...prev, [catId]: val }));
                setAddCatalogCategory(catId);
              }}
              onFocus={() => setAddCatalogCategory(catId)}
              placeholder={`Add more ${catLabel}`}
              className="w-full bg-transparent text-white placeholder:text-brand-perk/90 font-semibold text-xs focus:outline-none cursor-text"
            />
          </div>
          {catalogSearchQueries[catId] ? (
            <button
              type="button"
              onClick={() => {
                setCatalogSearchQueries((prev) => ({ ...prev, [catId]: "" }));
              }}
              className="text-white/40 hover:text-white text-xs px-1 cursor-pointer shrink-0"
              title="Clear search"
            >
              ✕
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setAddCatalogCategory(isCategoryOpen ? null : catId)}
              className="text-white/40 hover:text-brand-perk text-[11px] shrink-0 cursor-pointer select-none transition-colors"
            >
              click here to select
            </button>
          )}
        </div>

        {isCategoryOpen && (
          <div className="p-2.5 rounded-xl bg-[#1B1B26] border border-brand-perk/30 space-y-2 shadow-2xl">
            <div className="flex items-center justify-between px-1 pb-1 border-b border-white/10 text-[11px] text-white/50">
              <span>
                {query
                  ? `Matching ${availableItems.length} offering${availableItems.length === 1 ? "" : "s"}`
                  : `Select or search ${catLabel}`}
              </span>
              <button
                type="button"
                onClick={() => setAddCatalogCategory(null)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
              {availableItems.map((item) => {
                const isAlreadyAdded = (catalogItems || []).some((c) => c.id === item.id);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-brand-perk/30 gap-2.5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl object-cover shrink-0 border border-white/10 shadow-sm"
                      />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-white truncate">{item.title}</div>
                        <div className="text-[11px] sm:text-xs text-white/50 truncate">
                          {item.vendor} · <span className="text-brand-perk font-semibold">{item.priceText}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!isAlreadyAdded && onAddCatalogItem) {
                          onAddCatalogItem(item);
                        }
                        setAddCatalogCategory(null);
                        setCatalogSearchQueries((prev) => ({ ...prev, [catId]: "" }));
                      }}
                      disabled={isAlreadyAdded}
                      className={`px-3 py-1 rounded-lg text-[11px] font-black shrink-0 transition-colors ${
                        isAlreadyAdded
                          ? "bg-white/10 text-white/40 cursor-default"
                          : "bg-brand-perk text-[#14140F] hover:bg-white cursor-pointer"
                      }`}
                    >
                      {isAlreadyAdded ? "Added" : "+ Add"}
                    </button>
                  </div>
                );
              })}

              {availableItems.length === 0 && (
                <div className="text-center py-3 text-white/40 text-xs">
                  No offerings found for this search.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const toggleLiveService = (id: string) => {
    setSelectedLiveServices((prev) =>
      prev.includes(id) ? prev.filter((sId) => sId !== id) : [...prev, id]
    );
  };

  // Navigation handlers
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date) {
      setIsCalendarOpen(true);
      return;
    }
    setCurrentStep("get_price");
  };

  const handleFinalWhatsAppSubmit = () => {
    let text = "";

    if (isCatalogMode) {
      const catalogListText =
        (catalogItems || []).length > 0
          ? (catalogItems || [])
              .map((item) => {
                const cost =
                  item.unitText?.includes("/ plate") || item.category === "buffet"
                    ? `₹${(item.numericPrice * totalGuests).toLocaleString("en-IN")} (${totalGuests} guests × ₹${item.numericPrice}/plate)`
                    : `₹${item.numericPrice.toLocaleString("en-IN")}`;
                return `  • [${item.category.toUpperCase()}] ${item.title} (${item.vendor}) - ${cost}`;
              })
              .join("\n")
          : "  • None selected";

      text = `Hi The Vibe House! 👋\n\nI want to finalize my Event360 package:\n\n📅 *Event Details:*\n• Package: ${topic || "Event360 Custom Experience"} (${totalGuests} Guests)\n• City: ${form.city}\n• Occasion: ${form.occasion}\n• Date: ${formatDisplayDate(form.date)}\n• Delivery Time: ${form.deliveryTime || "Flexible"}\n• Veg / Non-Veg: ${form.vegGuests} Veg, ${form.nonVegGuests} Non-Veg\n\n✨ *Selected Catalog Offerings (${(catalogItems || []).length} items):*\n${catalogListText}\n\n💰 *Estimated Total:* ₹${grandTotal.toLocaleString("en-IN")}`;

      if (additionalNotes?.trim()) {
        text += `\n\n📝 *Custom Event360 Notes:*\n${additionalNotes.trim()}`;
      }

      text += `\n\nPlease confirm availability and share final booking quote!`;
    } else {
      const dishListText = dishes
        .map((d) => `  • ${d.name} (${d.quantity}${d.unit})`)
        .join("\n");

      const liveServicesText =
        !hideAddonServices && selectedLiveServices.length > 0
          ? selectedLiveServices
              .map((sId) => {
                const s = LIVE_SERVICES.find((item) => item.id === sId);
                return `  • ${s?.title || sId} (${s?.priceDisplay || `₹${s?.price}`})`;
              })
              .join("\n")
          : "  • None";

      text = `Hi The Vibe House! 👋\n\nI have customized my event catering package:\n\n📅 *Event Details:*\n• Package: ${topic || "Custom Catering Package"} (${totalGuests} Guests)\n• City: ${form.city}\n• Occasion: ${form.occasion}\n• Date: ${formatDisplayDate(form.date)}\n• Delivery Time: ${form.deliveryTime || "Flexible"}\n• Veg / Non-Veg: ${form.vegGuests} Veg, ${form.nonVegGuests} Non-Veg\n\n🍽️ *Customized Menu Items:*\n${dishListText}\n\n${!hideAddonServices ? `✨ *Add-on Services:*\n${liveServicesText}\n\n` : ""}💰 *Estimated Total:* ₹${grandTotal.toLocaleString("en-IN")} (₹${baseRatePerGuest}/plate + Add-ons)`;

      if (additionalNotes?.trim()) {
        text += `\n\n📝 *Custom Event Notes:*\n${additionalNotes.trim()}`;
      }

      text += `\n\nPlease confirm availability and share final booking quote!`;
    }

    const waUrl = `https://wa.me/917619523041?text=${encodeURIComponent(text)}`;
    const newWindow = window.open(waUrl, "_blank");
    if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
      window.location.href = waUrl;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  if (!mounted || typeof document === "undefined") return null;

  // Group dishes by category
  const starterDishes = dishes.filter((d) => d.category === "starter");
  const mainDishes = dishes.filter((d) => d.category === "main");
  const breadRiceDishes = dishes.filter((d) => d.category === "bread_rice");
  const dessertDishes = dishes.filter((d) => d.category === "dessert");

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[300]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="fixed inset-0 z-[301] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-2xl bg-[#14141B] border border-white/15 rounded-3xl shadow-2xl p-5 sm:p-7 max-h-[92vh] flex flex-col overflow-hidden">
              {/* 1. Top Bar: Step Progress Capsule + Dedicated Close Button */}
              <div className="flex items-center gap-2.5 sm:gap-3 mb-5 shrink-0">
                {/* Step Indicator Capsule */}
                <div className="flex-1 bg-white/[0.04] border border-white/10 rounded-2xl p-2.5 flex items-center justify-around">
                  {/* Step 1: Select Event */}
                  <button
                    type="button"
                    onClick={() => setCurrentStep("select_event")}
                    className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      currentStep === "select_event"
                        ? "text-brand-perk"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-sm transition-all ${
                        currentStep === "select_event"
                          ? "bg-brand-perk/15 border border-brand-perk/40 text-brand-perk"
                          : "bg-white/5 border border-white/10 text-white/40"
                      }`}
                    >
                      🎉
                    </div>
                    <span className="text-[11px] font-black tracking-tight">Select Event</span>
                  </button>

                  <span className="text-white/20 text-xs">→</span>

                  {/* Step 2: Get Price */}
                  <button
                    type="button"
                    onClick={() => {
                      if (form.date) setCurrentStep("get_price");
                      else setIsCalendarOpen(true);
                    }}
                    className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      currentStep === "get_price"
                        ? "text-brand-perk"
                        : "text-white/40 hover:text-white/80"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-sm transition-all ${
                        currentStep === "get_price"
                          ? "bg-brand-perk/15 border border-brand-perk/40 text-brand-perk"
                          : "bg-white/5 border border-white/10 text-white/40"
                      }`}
                    >
                      📋
                    </div>
                    <span className={`text-[11px] tracking-tight ${currentStep === "get_price" ? "font-black" : "font-semibold"}`}>
                      Get Price
                    </span>
                  </button>

                  <span className="text-white/20 text-xs">→</span>

                  {/* Step 3: Payment */}
                  <button
                    type="button"
                    onClick={() => {
                      if (form.date) setCurrentStep("payment");
                    }}
                    className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                      currentStep === "payment"
                        ? "text-brand-perk"
                        : "text-white/40 hover:text-white/80"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-sm transition-all ${
                        currentStep === "payment"
                          ? "bg-brand-perk/15 border border-brand-perk/40 text-brand-perk"
                          : "bg-white/5 border border-white/10 text-white/40"
                      }`}
                    >
                      💳
                    </div>
                    <span className={`text-[11px] tracking-tight ${currentStep === "payment" ? "font-black" : "font-semibold"}`}>
                      Payment
                    </span>
                  </button>
                </div>

                {/* Close Button: Refined, non-overlapping glass pill */}
                <button
                  type="button"
                  onClick={onClose}
                  className="w-11 h-11 rounded-2xl bg-white/[0.06] hover:bg-white/15 border border-white/15 hover:border-white/30 text-white/70 hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg hover:scale-105 active:scale-95 shrink-0 group"
                  aria-label="Close modal"
                >
                  <X size={18} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform duration-200" />
                </button>
              </div>

              {/* ======================================================== */}
              {/* STEP 1: SELECT EVENT (Event Details) */}
              {/* ======================================================== */}
              {currentStep === "select_event" && (
                <div className="flex-1 overflow-y-auto pr-1">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      Event Details
                    </h2>
                    
                    <div className="flex items-center justify-center gap-2 text-white/30 my-2">
                      <span className="tracking-[0.25em] text-xs">••••••••</span>
                      <span className="text-brand-perk text-xs" role="img" aria-label="sparkle">✨</span>
                      <span className="tracking-[0.25em] text-xs">••••••••</span>
                    </div>

                    {topic && (
                      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-perk/10 border border-brand-perk/20 text-brand-perk text-xs font-bold mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-perk" />
                        <span className="truncate max-w-[280px] sm:max-w-md">{topic}</span>
                      </div>
                    )}
                  </div>

                  {/* 6 Fields Grid */}
                  <form onSubmit={handleStep1Submit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                      
                      {/* City */}
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/80 mb-1.5">
                          <span>🏙️</span>
                          <span>City</span>
                        </label>
                        <div className="relative bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2.5 focus-within:border-brand-perk/50 transition-colors">
                          <select
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            className="w-full bg-transparent text-white text-xs sm:text-sm font-semibold outline-none cursor-pointer [&>option]:bg-[#16161F] [&>option]:text-white"
                          >
                            <option value="Bangalore">Bangalore</option>
                            <option value="Delhi NCR">Delhi NCR</option>
                            <option value="Mumbai">Mumbai</option>
                            <option value="Hyderabad">Hyderabad</option>
                            <option value="Chennai">Chennai</option>
                            <option value="Pune">Pune</option>
                            <option value="Kolkata">Kolkata</option>
                          </select>
                        </div>
                      </div>

                      {/* Occasion */}
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/80 mb-1.5">
                          <span>🎉</span>
                          <span>Occasion</span>
                        </label>
                        <div className="relative bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2.5 focus-within:border-brand-perk/50 transition-colors">
                          <select
                            name="occasion"
                            value={form.occasion}
                            onChange={handleChange}
                            className="w-full bg-transparent text-white text-xs sm:text-sm font-semibold outline-none cursor-pointer [&>option]:bg-[#16161F] [&>option]:text-white"
                          >
                            <option value="Pooja @ Home">Pooja @ Home</option>
                            <option value="Birthday Party">Birthday Party</option>
                            <option value="Housewarming">Housewarming</option>
                            <option value="Corporate / Office">Corporate / Office</option>
                            <option value="Anniversary">Anniversary</option>
                            <option value="Cocktail & Card Party">Cocktail & Card Party</option>
                            <option value="Kids Birthday">Kids Birthday</option>
                            <option value="Wedding / Pre-Wedding">Wedding / Pre-Wedding</option>
                            <option value="Other Celebration">Other Celebration</option>
                          </select>
                        </div>
                      </div>

                      {/* Event Date: Interactive Custom Picker */}
                      <div className="relative" ref={calendarRef}>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/80 mb-1.5">
                          <span>📅</span>
                          <span>Event Date</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                          className={`w-full flex items-center justify-between bg-white/5 border ${
                            isCalendarOpen
                              ? "border-brand-perk ring-1 ring-brand-perk/40 shadow-[0_0_15px_rgba(190,255,80,0.15)]"
                              : "border-white/10 hover:border-white/20"
                          } rounded-2xl px-3.5 py-2.5 transition-all cursor-pointer text-left`}
                        >
                          <span
                            className={
                              form.date
                                ? "text-white text-xs sm:text-sm font-semibold truncate"
                                : "text-white/40 text-xs sm:text-sm font-medium"
                            }
                          >
                            {formatDisplayDate(form.date)}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`text-white/40 transition-transform duration-200 shrink-0 ml-1 ${
                              isCalendarOpen ? "rotate-180 text-brand-perk" : ""
                            }`}
                          />
                        </button>

                        {/* Interactive Calendar Popover */}
                        <AnimatePresence>
                          {isCalendarOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -6, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -6, scale: 0.98 }}
                              transition={{ duration: 0.15 }}
                              className="absolute top-full left-0 mt-2 z-[320] w-[290px] sm:w-[310px] bg-[#161622] border border-white/20 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl"
                            >
                              <div className="flex items-center gap-1.5 mb-3 pb-2.5 border-b border-white/10 text-[11px]">
                                <button
                                  type="button"
                                  onClick={() => handleQuickSelect(0)}
                                  className="flex-1 py-1 px-1.5 rounded-lg bg-white/5 hover:bg-brand-perk/20 hover:text-brand-perk text-white/70 font-semibold transition-colors cursor-pointer text-center"
                                >
                                  Today
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleQuickSelect(1)}
                                  className="flex-1 py-1 px-1.5 rounded-lg bg-white/5 hover:bg-brand-perk/20 hover:text-brand-perk text-white/70 font-semibold transition-colors cursor-pointer text-center"
                                >
                                  Tomorrow
                                </button>
                                <button
                                  type="button"
                                  onClick={handleWeekendSelect}
                                  className="flex-1 py-1 px-1.5 rounded-lg bg-white/5 hover:bg-brand-perk/20 hover:text-brand-perk text-white/70 font-semibold transition-colors cursor-pointer text-center"
                                >
                                  Weekend
                                </button>
                              </div>

                              <div className="flex items-center justify-between mb-2.5 px-1">
                                <span className="text-xs sm:text-sm font-black text-white">
                                  {monthNames[viewMonth]} {viewYear}
                                </span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={!canGoPrev}
                                    onClick={handlePrevMonth}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:hover:bg-transparent cursor-pointer transition-colors"
                                  >
                                    <ChevronLeft size={16} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={handleNextMonth}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                                  >
                                    <ChevronRight size={16} />
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-7 gap-1 text-center mb-1 text-[10px] font-bold text-white/40">
                                <span>Su</span>
                                <span>Mo</span>
                                <span>Tu</span>
                                <span>We</span>
                                <span>Th</span>
                                <span>Fr</span>
                                <span>Sa</span>
                              </div>

                              <div className="grid grid-cols-7 gap-1 text-center">
                                {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                                  <div key={`empty-${idx}`} className="h-7" />
                                ))}
                                {Array.from({ length: totalDays }).map((_, idx) => {
                                  const dayNum = idx + 1;
                                  const thisDate = new Date(viewYear, viewMonth, dayNum);
                                  thisDate.setHours(0, 0, 0, 0);
                                  const isPast = thisDate < today;
                                  const isToday = thisDate.getTime() === today.getTime();
                                  const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
                                  const isSelected = form.date === dateStr;

                                  return (
                                    <button
                                      key={dayNum}
                                      type="button"
                                      disabled={isPast}
                                      onClick={() => handleSelectDate(dayNum)}
                                      className={`h-7 w-7 sm:h-8 sm:w-8 mx-auto flex items-center justify-center rounded-xl text-xs font-semibold transition-all ${
                                        isSelected
                                          ? "bg-brand-perk text-[#14140F] font-black shadow-md shadow-brand-perk/30 scale-105"
                                          : isToday
                                          ? "border border-brand-perk/60 text-brand-perk font-bold hover:bg-brand-perk/10"
                                          : isPast
                                          ? "text-white/20 cursor-not-allowed"
                                          : "text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
                                      }`}
                                    >
                                      {dayNum}
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Delivery Time */}
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/80 mb-1.5">
                          <span>🕒</span>
                          <span>Delivery Time</span>
                        </label>
                        <div className="bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2.5 focus-within:border-brand-perk/50 transition-colors">
                          <select
                            name="deliveryTime"
                            value={form.deliveryTime}
                            onChange={handleChange}
                            className="w-full bg-transparent text-white text-xs sm:text-sm font-semibold outline-none cursor-pointer [&>option]:bg-[#16161F] [&>option]:text-white"
                          >
                            <option value="">Select a Time</option>
                            <option value="12:00 PM - 1:00 PM (Lunch)">12:00 PM - 1:00 PM (Lunch)</option>
                            <option value="1:00 PM - 2:00 PM (Lunch)">1:00 PM - 2:00 PM (Lunch)</option>
                            <option value="2:00 PM - 3:00 PM (Late Lunch)">2:00 PM - 3:00 PM (Late Lunch)</option>
                            <option value="4:00 PM - 5:00 PM (Hi-Tea)">4:00 PM - 5:00 PM (Hi-Tea)</option>
                            <option value="5:00 PM - 6:00 PM (Hi-Tea)">5:00 PM - 6:00 PM (Hi-Tea)</option>
                            <option value="7:00 PM - 8:00 PM (Dinner)">7:00 PM - 8:00 PM (Dinner)</option>
                            <option value="8:00 PM - 9:00 PM (Dinner)">8:00 PM - 9:00 PM (Dinner)</option>
                            <option value="9:00 PM - 10:00 PM (Late Dinner)">9:00 PM - 10:00 PM (Late Dinner)</option>
                          </select>
                        </div>
                      </div>

                      {/* Veg Guest */}
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/80 mb-1.5">
                          <span>🥗</span>
                          <span>Veg Guest</span>
                        </label>
                        <div className="bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2.5 focus-within:border-brand-perk/50 transition-colors">
                          <select
                            name="vegGuests"
                            value={form.vegGuests}
                            onChange={handleChange}
                            className="w-full bg-transparent text-white text-xs sm:text-sm font-semibold outline-none cursor-pointer [&>option]:bg-[#16161F] [&>option]:text-white"
                          >
                            {[10, 15, 20, 25, 30, 35, 40, 50, 60, 75, 100, 150, 200, 250, 300, 400, 500].map((num) => (
                              <option key={num} value={num}>{num} Guests</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Non Veg Guest */}
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-bold text-white/80 mb-1.5">
                          <span>🍗</span>
                          <span>Non Veg Guest</span>
                        </label>
                        <div className="bg-white/5 border border-white/10 rounded-2xl px-3.5 py-2.5 focus-within:border-brand-perk/50 transition-colors">
                          <select
                            name="nonVegGuests"
                            value={form.nonVegGuests}
                            onChange={handleChange}
                            className="w-full bg-transparent text-white text-xs sm:text-sm font-semibold outline-none cursor-pointer [&>option]:bg-[#16161F] [&>option]:text-white"
                          >
                            {[0, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 250, 300].map((num) => (
                              <option key={num} value={num}>{num} Guests</option>
                            ))}
                          </select>
                        </div>
                      </div>

                    </div>
 
                    {/* Customize Menu Action Button */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2.5 py-4 px-8 rounded-full bg-brand-perk hover:bg-[#a6e546] text-[#14140F] font-black text-sm sm:text-base tracking-wide transition-all shadow-xl shadow-brand-perk/25 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    >
                      <span>Customize Menu</span>
                      <ArrowRight size={18} strokeWidth={2.5} />
                    </button>

                    <p className="text-center text-[11px] text-white/40 mt-3 font-medium">
                      Select your event details above to customize your menu dishes &amp; get instant pricing.
                    </p>
                  </form>
                </div>
              )}

              {/* ======================================================== */}
              {/* STEP 2: GET PRICE (Customize Package) */}
              {/* ======================================================== */}
              {currentStep === "get_price" && (
                <div className="flex-1 flex flex-col overflow-hidden">
                  
                  {/* Scrollable Middle Body */}
                  <div className="flex-1 overflow-y-auto pr-1 space-y-4">
                    
                    {/* Header: Title & Accent */}
                    <div className="text-center pt-1 mb-2">
                      <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        Customize Package
                      </h2>
                      
                      <div className="flex items-center justify-center gap-2 text-white/30 my-2">
                        <span className="tracking-[0.25em] text-xs">••••••••</span>
                        <span className="text-brand-perk text-xs" role="img" aria-label="sparkle">✨</span>
                        <span className="tracking-[0.25em] text-xs">••••••••</span>
                      </div>
                    </div>

                    {/* AI Guest Optimization Pill */}
                    <div className="bg-gradient-to-r from-[#FFBE00]/15 via-[#FFBE00]/10 to-transparent border border-[#FFBE00]/30 rounded-2xl px-4 py-2.5 flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-2 text-white">
                        <span className="px-2 py-0.5 rounded-md bg-[#FFBE00]/20 text-[#FFBE00] font-black text-[10px] flex items-center gap-1">
                          <Sparkles size={11} />
                          AI
                        </span>
                        <span>No wastage, optimized for</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-white font-black">
                          {totalGuests} guests
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCurrentStep("select_event")}
                        className="text-white/60 hover:text-brand-perk flex items-center gap-1 text-[11px] cursor-pointer transition-colors"
                        title="Edit guest count"
                      >
                        <Pencil size={13} />
                      </button>
                    </div>

                    {/* 3. Course Accordions */}
                    <div className="space-y-3">
                      {isCatalogMode ? (
                        <>
                          {(() => {
                            const selectedCategories = CATALOG_CATEGORIES_CONFIG.filter((cat) =>
                              (catalogItems || []).some((item) => item.category === cat.id)
                            );

                            if (selectedCategories.length === 0) {
                              return (
                                <div className="p-8 text-center border border-white/10 rounded-2xl bg-white/[0.02] space-y-2">
                                  <p className="text-sm font-bold text-white">No offerings selected</p>
                                  <p className="text-xs text-white/50">
                                    Please add offerings from the Event360 catalog to customize your package.
                                  </p>
                                </div>
                              );
                            }

                            return selectedCategories.map((cat) => {
                              const categoryItems = (catalogItems || []).filter(
                                (item) => item.category === cat.id
                              );
                              const isExpanded = Boolean(catalogExpandedSections[cat.id]);

                              return (
                                <div
                                  key={cat.id}
                                  className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]"
                                >
                                  <button
                                    type="button"
                                    onClick={() => toggleCatalogSection(cat.id)}
                                    className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                                  >
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-sm text-white">{cat.label}</span>
                                      <span className="text-xs text-brand-perk font-bold">
                                        ({categoryItems.length} Items Added)
                                      </span>
                                    </div>
                                    {isExpanded ? (
                                      <ChevronUp size={18} className="text-white/40" />
                                    ) : (
                                      <ChevronDown size={18} className="text-white/40" />
                                    )}
                                  </button>

                                  {isExpanded && (
                                    <div className="p-4 pt-3.5 space-y-2.5 border-t border-white/10">
                                      {renderSearchCatalogInput(cat.id, cat.label)}

                                      {/* Catalog items list */}
                                      {categoryItems.map((item) => (
                                        <div
                                          key={item.id}
                                          className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-brand-perk/30 gap-3.5 sm:gap-4 transition-all shadow-sm"
                                        >
                                          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                                            <img
                                              src={item.image}
                                              alt={item.title}
                                              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl object-cover shrink-0 border border-white/15 shadow-md"
                                            />
                                            <div className="min-w-0 flex-1">
                                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-brand-perk px-2 py-0.5 rounded-md bg-brand-perk/10 border border-brand-perk/25">
                                                  {item.tagLabel || cat.label}
                                                </span>
                                                <h4 className="text-sm sm:text-base font-extrabold text-white truncate">
                                                  {item.title}
                                                </h4>
                                              </div>
                                              <p className="text-xs sm:text-[13px] text-white/60 font-medium truncate">
                                                {item.vendor || item.caption || item.description}
                                              </p>
                                            </div>
                                          </div>

                                          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                                            <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm font-black text-brand-perk whitespace-nowrap shadow-sm">
                                              {item.priceText}
                                            </div>
                                            {onRemoveCatalogItem && (
                                              <button
                                                type="button"
                                                onClick={() => onRemoveCatalogItem(item.id)}
                                                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/15 cursor-pointer transition-colors border border-transparent hover:border-red-500/20"
                                                aria-label={`Remove ${item.title}`}
                                                title="Remove from cart"
                                              >
                                                <Trash2 size={16} />
                                              </button>
                                            )}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            });
                          })()}
                        </>
                      ) : (
                        <>
                          {/* COURSE 1: Starter */}
                      <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
                        <button
                          type="button"
                          onClick={() => toggleSection("starter")}
                          className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">Starter</span>
                            <span className="text-xs text-brand-perk font-bold">
                              ({starterDishes.length} Items Added)
                            </span>
                          </div>
                          {expandedSections.starter ? (
                            <ChevronUp size={18} className="text-white/40" />
                          ) : (
                            <ChevronDown size={18} className="text-white/40" />
                          )}
                        </button>

                        {expandedSections.starter && (
                          <div className="p-4 pt-3.5 space-y-2.5 border-t border-white/10">
                            {renderSearchCourseInput("starter", "Starter")}

                            {/* Dishes List */}
                            {starterDishes.map((dish) => (
                              <div
                                key={dish.id}
                                className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 gap-3"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <img
                                    src={dish.image}
                                    alt={dish.name}
                                    className="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/10"
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 mb-0.5">
                                      <div className="w-3.5 h-3.5 rounded-[2px] border border-green-500 flex items-center justify-center shrink-0">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                      </div>
                                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                                        {dish.name}
                                      </h4>
                                    </div>
                                    <span className="text-[10px] text-white/50">Chef Recommended</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/10">
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, -1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Minus size={12} />
                                    </button>
                                    <span className="px-2 text-xs font-black text-white min-w-[45px] text-center">
                                      {dish.quantity}{dish.unit}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, 1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Plus size={12} />
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeDish(dish.id)}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer transition-colors"
                                    aria-label="Remove dish"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* COURSE 2: Main course */}
                      <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
                        <button
                          type="button"
                          onClick={() => toggleSection("main")}
                          className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">Main course</span>
                            <span className="text-xs text-brand-perk font-bold">
                              ({mainDishes.length} Items Added)
                            </span>
                          </div>
                          {expandedSections.main ? (
                            <ChevronUp size={18} className="text-white/40" />
                          ) : (
                            <ChevronDown size={18} className="text-white/40" />
                          )}
                        </button>

                        {expandedSections.main && (
                          <div className="p-4 pt-3.5 space-y-2.5 border-t border-white/10">
                            {renderSearchCourseInput("main", "Main course")}

                            {mainDishes.map((dish) => (
                              <div
                                key={dish.id}
                                className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 gap-3"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <img
                                    src={dish.image}
                                    alt={dish.name}
                                    className="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/10"
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 mb-0.5">
                                      <div className="w-3.5 h-3.5 rounded-[2px] border border-green-500 flex items-center justify-center shrink-0">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                      </div>
                                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                                        {dish.name}
                                      </h4>
                                    </div>
                                    <span className="text-[10px] text-white/50">Homestyle preparation</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/10">
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, -1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Minus size={12} />
                                    </button>
                                    <span className="px-2 text-xs font-black text-white min-w-[45px] text-center">
                                      {dish.quantity}{dish.unit}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, 1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Plus size={12} />
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeDish(dish.id)}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer transition-colors"
                                    aria-label="Remove dish"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* COURSE 3: Bread, Rice & Noodles */}
                      <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
                        <button
                          type="button"
                          onClick={() => toggleSection("bread_rice")}
                          className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">Bread, Rice &amp; Noodles</span>
                            <span className="text-xs text-brand-perk font-bold">
                              ({breadRiceDishes.length} Items Added)
                            </span>
                          </div>
                          {expandedSections.bread_rice ? (
                            <ChevronUp size={18} className="text-white/40" />
                          ) : (
                            <ChevronDown size={18} className="text-white/40" />
                          )}
                        </button>

                        {expandedSections.bread_rice && (
                          <div className="p-4 pt-3.5 space-y-2.5 border-t border-white/10">
                            {renderSearchCourseInput("bread_rice", "Bread, Rice & Noodles")}

                            {breadRiceDishes.map((dish) => (
                              <div
                                key={dish.id}
                                className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 gap-3"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <img
                                    src={dish.image}
                                    alt={dish.name}
                                    className="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/10"
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 mb-0.5">
                                      <div className="w-3.5 h-3.5 rounded-[2px] border border-green-500 flex items-center justify-center shrink-0">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                      </div>
                                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                                        {dish.name}
                                      </h4>
                                    </div>
                                    <span className="text-[10px] text-white/50">Freshly prepared</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/10">
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, -1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Minus size={12} />
                                    </button>
                                    <span className="px-2 text-xs font-black text-white min-w-[45px] text-center">
                                      {dish.quantity}{dish.unit}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, 1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Plus size={12} />
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeDish(dish.id)}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer transition-colors"
                                    aria-label="Remove dish"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* COURSE 4: Dessert & Accompaniments */}
                      <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
                        <button
                          type="button"
                          onClick={() => toggleSection("dessert")}
                          className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">Dessert &amp; Accompaniments</span>
                            <span className="text-xs text-brand-perk font-bold">
                              ({dessertDishes.length} Items Added)
                            </span>
                          </div>
                          {expandedSections.dessert ? (
                            <ChevronUp size={18} className="text-white/40" />
                          ) : (
                            <ChevronDown size={18} className="text-white/40" />
                          )}
                        </button>

                        {expandedSections.dessert && (
                          <div className="p-4 pt-3.5 space-y-2.5 border-t border-white/10">
                            {renderSearchCourseInput("dessert", "Dessert")}

                            {dessertDishes.map((dish) => (
                              <div
                                key={dish.id}
                                className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 gap-3"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <img
                                    src={dish.image}
                                    alt={dish.name}
                                    className="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/10"
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 mb-0.5">
                                      <div className="w-3.5 h-3.5 rounded-[2px] border border-green-500 flex items-center justify-center shrink-0">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                      </div>
                                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                                        {dish.name}
                                      </h4>
                                    </div>
                                    <span className="text-[10px] text-white/50">Artisanal dessert</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/10">
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, -1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Minus size={12} />
                                    </button>
                                    <span className="px-2 text-xs font-black text-white min-w-[45px] text-center">
                                      {dish.quantity}{dish.unit}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(dish.id, 1)}
                                      className="w-6 h-6 rounded flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                                    >
                                      <Plus size={12} />
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeDish(dish.id)}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer transition-colors"
                                    aria-label="Remove dish"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* COURSE 5: Add-on Services (Only shown if !hideAddonServices) */}
                  {!hideAddonServices && (
                    <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
                        <button
                          type="button"
                          onClick={() => toggleSection("live_services")}
                          className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">Add-on Services</span>
                            <span className="text-xs text-brand-perk font-bold">
                              ({selectedLiveServices.length} Items added)
                            </span>
                          </div>
                          {expandedSections.live_services ? (
                            <ChevronUp size={18} className="text-white/40" />
                          ) : (
                            <ChevronDown size={18} className="text-white/40" />
                          )}
                        </button>

                        {expandedSections.live_services && (
                          <div className="p-4 pt-3.5 border-t border-white/10">
                            <p className="text-[11px] text-white/50 mb-3">
                              Select add-ons like Serves, Decor, Cake, and Photography to elevate your party experience:
                            </p>
                            
                            {/* 4-column responsive grid of add-on services */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              {LIVE_SERVICES.map((service) => {
                                const isSelected = selectedLiveServices.includes(service.id);
                                return (
                                  <div
                                    key={service.id}
                                    onClick={() => toggleLiveService(service.id)}
                                    className={`relative p-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                                      isSelected
                                        ? "bg-brand-perk/10 border-brand-perk shadow-[0_0_15px_rgba(190,255,80,0.2)] ring-1 ring-brand-perk/40"
                                        : "bg-white/5 border-white/10 hover:border-white/20"
                                    }`}
                                  >
                                    <div className="relative aspect-video rounded-xl overflow-hidden mb-2 border border-white/10">
                                      <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover"
                                      />
                                      {isSelected && (
                                        <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-brand-perk text-[#14140F] flex items-center justify-center font-bold text-xs shadow-md">
                                          <Check size={12} strokeWidth={3} />
                                        </div>
                                      )}
                                    </div>

                                    <div className="mt-1">
                                      <h5 className="text-xs sm:text-sm font-black text-white leading-tight line-clamp-1 mb-1">
                                        {service.title}
                                      </h5>
                                      <div className="text-[11px] sm:text-xs font-black text-[#FF9400] tracking-tight">
                                        {service.priceDisplay || `+₹${service.price.toLocaleString("en-IN")}`}
                                      </div>

                                      {/* Secondary Outlined Button Under Price Tag with brand-perk */}
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          toggleLiveService(service.id);
                                        }}
                                        className={`w-full mt-2.5 py-1.5 px-3 rounded-full font-bold text-xs transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer border ${
                                          isSelected
                                            ? "bg-brand-perk text-[#14140F] border-brand-perk font-black shadow-md shadow-brand-perk/25"
                                            : "bg-transparent text-brand-perk border-brand-perk hover:border-brand-perk hover:bg-brand-perk/10"
                                        }`}
                                      >
                                        {isSelected ? (
                                          <>
                                            <Check size={13} strokeWidth={3} className="text-[#14140F]" />
                                            <span>Added</span>
                                          </>
                                        ) : (
                                          <>
                                            <Plus size={13} strokeWidth={2.5} className="text-brand-perk" />
                                            <span>Add</span>
                                          </>
                                        )}
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    </div>

                  </div>

                  {/* Sticky Footer for Step 2 */}
                  <div className="pt-3 border-t border-white/10 shrink-0">
                    {/* Back + Check Price Button */}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCurrentStep("select_event")}
                        className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        title="Back to Event Details"
                        aria-label="Back"
                      >
                        <ArrowLeft size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setCurrentStep("payment")}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-brand-perk hover:bg-[#a6e546] text-[#14140F] font-black text-sm sm:text-base tracking-wide transition-all shadow-xl shadow-brand-perk/25 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                      >
                        <span>Check Price</span>
                        <ArrowRight size={18} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>

                </div>
              )}

              {/* ======================================================== */}
              {/* STEP 3: PAYMENT / PRICE SUMMARY */}
              {/* ======================================================== */}
              {currentStep === "payment" && (
                <div className="flex-1 flex flex-col overflow-hidden">
                  
                  <div className="flex-1 overflow-y-auto pr-1 space-y-4">
                    {/* Header */}
                    <div className="text-center pt-1 mb-2">
                      <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        Package Price Summary
                      </h2>
                      <div className="flex items-center justify-center gap-2 text-white/30 my-2">
                        <span className="tracking-[0.25em] text-xs">••••••••</span>
                        <span className="text-brand-perk text-xs" role="img" aria-label="sparkle">✨</span>
                        <span className="tracking-[0.25em] text-xs">••••••••</span>
                      </div>
                    </div>

                    {/* Price Total Card */}
                    <div className="p-5 rounded-3xl bg-gradient-to-b from-brand-perk/15 via-white/[0.04] to-white/[0.02] border border-brand-perk/30 text-center relative overflow-hidden">
                      <span className="text-[11px] font-black tracking-wider uppercase text-brand-perk mb-1 block">
                        ESTIMATED TOTAL FOR {totalGuests} GUESTS
                      </span>
                      <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                        ₹{grandTotal.toLocaleString("en-IN")}
                      </div>
                      <p className="text-xs text-white/60">
                        {isCatalogMode
                          ? `${(catalogItems || []).length} catalog offerings selected`
                          : `₹${baseRatePerGuest}/plate + Add-ons`}
                      </p>
                    </div>

                    {/* Itemized Cost Breakdown */}
                    {isCatalogMode ? (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2.5 text-xs">
                        <h4 className="font-bold text-white/90 text-sm mb-2 border-b border-white/10 pb-2">
                          Cost Breakdown
                        </h4>
                        {(catalogItems || []).map((item) => {
                          const itemCost =
                            item.unitText?.includes("/ plate") || item.category === "buffet"
                              ? item.numericPrice * totalGuests
                              : item.numericPrice;
                          return (
                            <div key={item.id} className="flex items-center justify-between text-white/80">
                              <span className="truncate pr-2">
                                {item.title}{" "}
                                <span className="text-white/40">
                                  ({item.unitText?.includes("/ plate") || item.category === "buffet"
                                    ? `${totalGuests} guests × ₹${item.numericPrice}/plate`
                                    : item.vendor})
                                </span>
                              </span>
                              <span className="font-bold text-white shrink-0">
                                ₹{itemCost.toLocaleString("en-IN")}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2.5 text-xs">
                        <h4 className="font-bold text-white/90 text-sm mb-2 border-b border-white/10 pb-2">
                          Cost Breakdown
                        </h4>
                        <div className="flex items-center justify-between text-white/80">
                          <span>Food Catering ({totalGuests} guests × ₹{baseRatePerGuest})</span>
                          <span className="font-bold text-white">₹{foodSubtotal.toLocaleString("en-IN")}</span>
                        </div>
                        {!hideAddonServices && selectedLiveServices.length > 0 && (
                          <div className="flex items-center justify-between text-white/80">
                            <span>Add-on Services ({selectedLiveServices.length} selected)</span>
                            <span className="font-bold text-brand-perk">+₹{liveServicesTotal.toLocaleString("en-IN")}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Event Details Review Pill */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs space-y-1.5">
                      <h4 className="font-bold text-white/90 text-sm mb-2 border-b border-white/10 pb-2">
                        Event Summary
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-white/70">
                        <div><strong className="text-white">City:</strong> {form.city}</div>
                        <div><strong className="text-white">Occasion:</strong> {form.occasion}</div>
                        <div><strong className="text-white">Date:</strong> {formatDisplayDate(form.date)}</div>
                        <div><strong className="text-white">Time:</strong> {form.deliveryTime || "Flexible"}</div>
                        <div><strong className="text-white">Veg Guests:</strong> {form.vegGuests}</div>
                        <div><strong className="text-white">Non-Veg Guests:</strong> {form.nonVegGuests}</div>
                      </div>
                    </div>

                    {/* Selected Dishes Summary */}
                    {isCatalogMode ? (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs">
                        <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-2">
                          <h4 className="font-bold text-white/90 text-sm">
                            Selected Catalog Offerings ({(catalogItems || []).length} Items)
                          </h4>
                          <button
                            type="button"
                            onClick={() => setCurrentStep("get_price")}
                            className="text-brand-perk hover:underline font-bold text-xs cursor-pointer"
                          >
                            Edit Items
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-white/75">
                          {(catalogItems || []).map((item) => (
                            <div key={item.id} className="flex items-center gap-1.5 truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-perk shrink-0" />
                              <span className="truncate">{item.title}</span>
                              <span className="text-white/40 font-mono text-[11px]">({item.priceText})</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs">
                        <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-2">
                          <h4 className="font-bold text-white/90 text-sm">
                            Customized Menu ({dishes.length} Items)
                          </h4>
                          <button
                            type="button"
                            onClick={() => setCurrentStep("get_price")}
                            className="text-brand-perk hover:underline font-bold text-xs cursor-pointer"
                          >
                            Edit Items
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-white/75">
                          {dishes.map((dish) => (
                            <div key={dish.id} className="flex items-center gap-1.5 truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-perk shrink-0" />
                              <span className="truncate">{dish.name}</span>
                              <span className="text-white/40 font-mono">({dish.quantity}{dish.unit})</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Custom Notes Summary if provided */}
                    {additionalNotes?.trim() && (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs space-y-1.5">
                        <h4 className="font-bold text-white/90 text-sm mb-1 border-b border-white/10 pb-2">
                          Custom Instructions &amp; Preferences
                        </h4>
                        <p className="text-white/80 whitespace-pre-line leading-relaxed font-normal">
                          {additionalNotes.trim()}
                        </p>
                      </div>
                    )}

                  </div>

                  {/* Sticky Footer for Step 3 */}
                  <div className="pt-3 border-t border-white/10 shrink-0">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCurrentStep("get_price")}
                        className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        title="Back to Customize Package"
                        aria-label="Back"
                      >
                        <ArrowLeft size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={handleFinalWhatsAppSubmit}
                        disabled={submitted}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-brand-perk hover:bg-[#a6e546] text-[#14140F] font-black text-sm sm:text-base tracking-wide transition-all shadow-xl shadow-brand-perk/25 hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {submitted ? (
                          <span>Opening WhatsApp ✓</span>
                        ) : (
                          <>
                            <span>Reserve &amp; Book on WhatsApp</span>
                            <ArrowRight size={18} strokeWidth={2.5} />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-center text-[11px] text-white/40 mt-2.5 font-medium">
                      Locks in your peak date &amp; connects you directly with our catering chef team.
                    </p>
                  </div>

                </div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}


