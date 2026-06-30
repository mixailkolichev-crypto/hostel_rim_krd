"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Waves,
  ParkingCircle,
  Sparkles,
  Clock,
  Snowflake,
  Star,
  Phone,
  Calendar,
  Users,
  CreditCard,
  Sun,
  Moon,
  ChevronRight,
  CheckCircle2,
  Lock,
  ArrowRight,
  Compass,
  MessageCircle
} from "lucide-react";
import {
  Modal,
  ModalTrigger,
  ModalBody,
  ModalContent,
  ModalFooter,
  useModal
} from "./ui/animated-modal";

// Translating Dictionary
const t = {
  en: {
    title: "Hotel RIM",
    subtitle: "Гостиница Рим • Krasnodar",
    greeting: "Welcome to Warm Hospitality",
    desc: "A premium, cozy refuge in the heart of Krasnodar. Experience ultimate comfort with round-the-clock service, refreshing wellness facilities, and highly secured accommodations designed for families and business travelers alike.",
    location: "Krasnodar, Ulitsa Arkhitektorov, 13",
    rating: "4.2 rating • 467 user reviews",
    support24: "24/7 Front Desk & Support",
    guaranteedCheckIn: "Guaranteed Check-in",
    quickNav: "Quick Navigation",
    overview: "Overview",
    reviews: "Reviews",
    features: "Features",
    contact: "Contact",
    bookNow: "Book Room",
    tourTitle: "Interactive Visual Tour",
    tourDesc: "Discover the premium spaces waiting for you at RIM Hotel.",
    viewGalleryBtn: "View Gallery & Features",
    poolTag: "Cozy Swimming Pool",
    saunaTag: "Relaxing Sauna",
    parkingTag: "Free Secure Parking",
    deskTag: "24/7 Front Desk",
    acTag: "Air Conditioned Rooms",
    closeBtn: "Close",
    bookBtn: "Book Now",
    amenitiesTitle: "Premium Amenities & Services",
    amenitiesDesc: "Every detail has been carefully designed to make your stay pleasant and stress-free.",
    secureCardTitle: "Secure Payments",
    secureCardDesc: "We accept all major bank cards with instant electronic receipts and advanced data security.",
    bookingWidgetTitle: "Check Room Availability",
    checkIn: "Check-in Date",
    checkOut: "Check-out Date",
    guests: "Guests count",
    roomType: "Room Category",
    calculatePrice: "Calculate Total",
    standardRoom: "Standard Cozy Room",
    comfortRoom: "Comfort Double Room",
    luxeRoom: "Terrace Deluxe Suite",
    familyRoom: "Family Premium Suite",
    bookingSuccess: "Booking Inquiry Sent!",
    bookingSuccessDesc: "Our receptionist will contact you within 15 minutes to confirm details. Your reservation token is ",
    reviewsTitle: "Loved by Guests",
    reviewsDesc: "Real feedback from travelers who stayed at Hotel RIM.",
    addressTitle: "Our Location",
    getDirections: "Get Directions on Yandex Maps",
    copied: "Address copied!"
  },
  ru: {
    title: "Гостиница «РИМ»",
    subtitle: "RIM Hotel • Краснодар",
    greeting: "Добро пожаловать в атмосферу уюта",
    desc: "Премиальный и по-домашнему теплый уголок в самом сердце Краснодара. Ощутите истинный комфорт благодаря круглосуточному обслуживанию, расслабляющей SPA-зоне с бассейном и сауной, а также охраняемой территории.",
    location: "г. Краснодар, ул. Архитекторов, 13",
    rating: "Рейтинг 4.2 • 467 отзывов гостей",
    support24: "Круглосуточная стойка регистрации",
    guaranteedCheckIn: "Гарантированное заселение",
    quickNav: "Быстрая навигация",
    overview: "Обзор",
    reviews: "Отзывы",
    features: "Услуги",
    contact: "Контакты",
    bookNow: "Забронировать",
    tourTitle: "Интерактивный 3D-тур",
    tourDesc: "Загляните внутрь уютных номеров и SPA-зоны отеля РИМ.",
    viewGalleryBtn: "Посмотреть галерею и удобства",
    poolTag: "Теплый бассейн",
    saunaTag: "Расслабляющая сауна",
    parkingTag: "Бесплатная парковка под охраной",
    deskTag: "Ресепшн 24/7",
    acTag: "Кондиционеры в номерах",
    closeBtn: "Закрыть",
    bookBtn: "Забронировать",
    amenitiesTitle: "Наши преимущества и удобства",
    amenitiesDesc: "Мы продумали каждую деталь, чтобы ваше пребывание было максимально приятным и беззаботным.",
    secureCardTitle: "Безопасная оплата",
    secureCardDesc: "Принимаем любые карты к оплате, выдаем официальные чеки и гарантируем сохранность данных.",
    bookingWidgetTitle: "Рассчитать стоимость и забронировать",
    checkIn: "Дата заезда",
    checkOut: "Дата выезда",
    guests: "Количество гостей",
    roomType: "Категория номера",
    calculatePrice: "Рассчитать стоимость",
    standardRoom: "Стандарт Уют",
    comfortRoom: "Комфорт Двухместный",
    luxeRoom: "Люкс Делюкс с Террасой",
    familyRoom: "Семейный Премиум",
    bookingSuccess: "Заявка успешно отправлена!",
    bookingSuccessDesc: "Наш администратор свяжется с вами по указанному номеру в течение 15 минут для подтверждения. Номер брони: ",
    reviewsTitle: "Отзывы наших гостей",
    reviewsDesc: "Реальные впечатления путешественников о проживании в гостинице «Рим».",
    addressTitle: "Как нас найти",
    getDirections: "Открыть на Яндекс.Картах",
    copied: "Адрес скопирован!"
  }
};

const images = [
  {
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=600",
    alt: "Cozy Premium Room",
    title: "Cozy Premium Room / Комфортабельный номер",
    rotate: -6
  },
  {
    src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=600",
    alt: "Inviting Swimming Pool",
    title: "Refreshing Indoor Pool / Чистый крытый бассейн",
    rotate: 5
  },
  {
    src: "https://images.unsplash.com/photo-1543422401-443280a8e654?auto=format&fit=crop&q=80&w=600",
    alt: "Relaxing Finnish Sauna",
    title: "Relaxing Sauna / Финская сауна для здоровья",
    rotate: -3
  },
  {
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4db85b?auto=format&fit=crop&q=80&w=600",
    alt: "Elegant Interiors",
    title: "Premium Interiors & Lounge / Стильные холлы отеля",
    rotate: 4
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600",
    alt: "Welcoming Suites",
    title: "Warm Family Comfort / Просторные семейные номера",
    rotate: -2
  }
];

const heroPhotos = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    title: "Cozy Family Comfort Room",
    titleRu: "Просторный семейный номер комфорт"
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
    title: "Boutique Double Room Setup",
    titleRu: "Двухместный номер категории Комфорт"
  },
  {
    src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800",
    title: "Relaxing Indoor Warm Pool",
    titleRu: "Чистый подогреваемый бассейн"
  },
  {
    src: "https://images.unsplash.com/photo-1543422401-443280a8e654?auto=format&fit=crop&q=80&w=800",
    title: "Bespoke Finnish Sauna Zone",
    titleRu: "Целебная финская сауна"
  }
];

export default function AnimatedModalDemo() {
  const [lang, setLang] = useState<"ru" | "en">("ru");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) {
        return saved === "dark";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });
  const [copied, setCopied] = useState<boolean>(false);
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % heroPhotos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Booking states
  const [checkIn, setCheckIn] = useState<string>("2026-07-10");
  const [checkOut, setCheckOut] = useState<string>("2026-07-15");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [roomCategory, setRoomCategory] = useState<string>("comfort");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [bookingSuccessId, setBookingSuccessId] = useState<string | null>(null);

  // Prices in Rubles per night
  const roomPrices: Record<string, number> = {
    standard: 3200,
    comfort: 4500,
    luxe: 6800,
    family: 8500
  };

  const getPriceMultiplier = (guests: number) => {
    if (guests <= 2) return 1;
    return 1 + (guests - 2) * 0.15; // 15% extra per guest
  };

  const calculateDays = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;
    const token = "RIM-" + Math.floor(100000 + Math.random() * 900000);
    setBookingSuccessId(token);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText("г. Краснодар, ул. Архитекторов, 13");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const text = t[lang];

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-black text-brand-ink dark:text-neutral-100 transition-colors duration-300 font-sans selection:bg-brand-terracotta/20 dark:selection:bg-brand-terracotta/40">
        
        {/* Navigation Bar */}
        <header id="navbar-header" className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-black/80 border-b border-brand-ink/10 dark:border-neutral-900 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2.5"
            >
              <div className="font-serif text-2xl font-bold tracking-tight text-brand-ink dark:text-white">
                {lang === "ru" ? "РИМ" : "RIM"}{" "}
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-light text-brand-terracotta ml-1.5">
                  Hotel
                </span>
              </div>
            </motion.div>

            {/* Middle Nav Desktop */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest">
              <a href="#overview" className="text-brand-ink/60 hover:text-brand-terracotta dark:text-neutral-300 dark:hover:text-brand-terracotta transition-colors pb-1">
                {text.overview}
              </a>
              <a href="#features" className="text-brand-ink/60 hover:text-brand-terracotta dark:text-neutral-300 dark:hover:text-brand-terracotta transition-colors pb-1">
                {text.features}
              </a>
              <a href="#reviews" className="text-brand-ink/60 hover:text-brand-terracotta dark:text-neutral-300 dark:hover:text-brand-terracotta transition-colors pb-1">
                {text.reviews}
              </a>
              <a href="#booking" className="text-brand-ink/60 hover:text-brand-terracotta dark:text-neutral-300 dark:hover:text-brand-terracotta transition-colors pb-1">
                {text.contact}
              </a>
            </nav>

            {/* Right Buttons */}
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <button
                onClick={() => setLang(lang === "ru" ? "en" : "ru")}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-brand-ink/10 dark:border-neutral-800 text-xs font-bold hover:bg-brand-ink/5 dark:hover:bg-neutral-800 transition-colors"
                title="Switch Language / Сменить язык"
              >
                {lang === "ru" ? "EN" : "RU"}
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-brand-ink/10 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:bg-brand-ink/5 dark:hover:bg-neutral-800 transition-colors"
                title="Toggle Theme / Переключить тему"
              >
                {isDarkMode ? <Sun className="w-4 h-4 text-brand-amber" /> : <Moon className="w-4 h-4 text-brand-ink" />}
              </button>

              <a
                href="#booking"
                className="hidden sm:inline-flex items-center px-5 py-2.5 text-xs font-semibold tracking-widest uppercase text-white bg-brand-terracotta hover:bg-brand-terracotta/90 rounded-full shadow-sm transition-all duration-200"
              >
                {text.bookNow}
              </a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section id="overview" className="relative pt-6 pb-16 md:py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              
              {/* Left Column (Business Intro) */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-terracotta/10 dark:bg-brand-terracotta/20 border border-brand-terracotta/20 text-brand-terracotta">
                  <span className="w-2 h-2 rounded-full bg-brand-terracotta animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider">{text.guaranteedCheckIn}</span>
                </div>

                <div className="address text-sm uppercase tracking-widest text-brand-terracotta font-semibold">
                  {text.location}
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-light text-brand-ink dark:text-white leading-[1.05] tracking-tight">
                  Stay Cozy,<br />
                  <span className="font-serif italic font-normal text-brand-terracotta">
                    {lang === "ru" ? "Почувствуйте Себя Дома" : "Feel at Home"}
                  </span>
                </h1>

                {/* Star Rating Badge */}
                <div className="rating flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-brand-amber">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-brand-ink/80 dark:text-neutral-300">
                    {text.rating}
                  </span>
                </div>

                <p className="text-base sm:text-lg text-brand-ink/75 dark:text-neutral-300 leading-relaxed max-w-xl font-light">
                  {text.desc}
                </p>

                {/* Info Tags / Location & Contact Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/45 dark:bg-neutral-900/40 p-6 rounded-2xl border border-brand-ink/5 dark:border-neutral-800/80 backdrop-blur-sm max-w-xl">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-terracotta shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-brand-ink/45 dark:text-neutral-500 block">{lang === "ru" ? "Адрес отеля" : "Hotel Address"}</span>
                      <button 
                        onClick={copyAddress}
                        className="text-sm font-semibold hover:text-brand-terracotta text-left transition-colors flex items-center gap-1.5"
                      >
                        {text.location}
                        <span className="text-[9px] text-brand-terracotta bg-brand-terracotta/10 px-1.5 py-0.5 rounded uppercase tracking-wider">
                          {copied ? text.copied : (lang === "ru" ? "копировать" : "copy")}
                        </span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-brand-terracotta shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-brand-ink/45 dark:text-neutral-500 block">{lang === "ru" ? "Поддержка клиентов" : "Guest Support"}</span>
                      <span className="text-sm font-semibold">{text.support24}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Navigation Links */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-ink/40 dark:text-neutral-500 block">
                    {text.quickNav}
                  </span>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {["overview", "features", "reviews", "booking"].map((section) => (
                      <a
                        key={section}
                        href={`#${section}`}
                        className="group flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-brand-ink/60 hover:text-brand-terracotta dark:text-neutral-300 dark:hover:text-brand-terracotta transition-colors"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-brand-ink/20 group-hover:text-brand-terracotta transition-transform group-hover:translate-x-0.5" />
                        {section === "overview" && text.overview}
                        {section === "features" && text.features}
                        {section === "reviews" && text.reviews}
                        {section === "booking" && text.contact}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Action CTA + Modal Trigger */}
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-widest uppercase text-white bg-brand-terracotta hover:bg-brand-terracotta/90 rounded-full shadow-lg transition-all duration-200"
                  >
                    {text.bookNow} <ArrowRight className="w-4 h-4" />
                  </a>

                  {/* Visual Tour Trigger wrapper */}
                  <div className="inline-block">
                    <Modal>
                      <ModalTrigger className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-widest uppercase text-white bg-brand-ink dark:bg-neutral-900 hover:bg-brand-terracotta dark:hover:bg-neutral-800 rounded-full transition-all duration-200 cursor-pointer">
                        <Compass className="w-4 h-4 text-brand-amber animate-spin-slow" />
                        {text.viewGalleryBtn}
                      </ModalTrigger>

                      <ModalBody>
                        <ModalContent>
                          <div className="space-y-4">
                            <div className="text-center max-w-md mx-auto">
                              <span className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
                                {text.subtitle}
                              </span>
                              <h3 className="text-3xl font-serif font-light text-brand-ink dark:text-white mt-1">
                                {text.tourTitle}
                              </h3>
                              <p className="text-xs text-brand-ink/60 dark:text-neutral-400 mt-2 font-light">
                                {text.tourDesc}
                              </p>
                            </div>

                            {/* Side-by-Side Images Gallery with hover animation */}
                            <div className="flex flex-wrap items-center justify-center gap-4 my-8 overflow-visible">
                              {images.map((img, idx) => (
                                <motion.div
                                  key={idx}
                                  initial={{ opacity: 0, y: 15 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: idx * 0.05 }}
                                  whileHover={{
                                    scale: 1.06,
                                    y: -6,
                                    zIndex: 10,
                                    transition: { duration: 0.2, ease: "easeOut" }
                                  }}
                                  className="relative w-40 sm:w-48 aspect-[4/3] rounded-sm overflow-hidden border-4 border-white dark:border-neutral-800 shadow-md hover:shadow-xl cursor-pointer bg-neutral-100 dark:bg-neutral-900"
                                >
                                  <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex items-end p-2 sm:p-3">
                                    <span className="text-[9px] sm:text-[11px] font-semibold text-white leading-tight w-full">
                                      {img.title}
                                    </span>
                                  </div>
                                </motion.div>
                              ))}
                            </div>

                            {/* Refactored bottom amenity info tags */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4">
                              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                                <Waves className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                                <span className="text-xs font-medium">{text.poolTag}</span>
                              </div>
                              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                                <Sparkles className="w-4 h-4 text-brand-amber shrink-0" />
                                <span className="text-xs font-medium">{text.saunaTag}</span>
                              </div>
                              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                                <ParkingCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span className="text-xs font-medium">{text.parkingTag}</span>
                              </div>
                              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                                <Clock className="w-4 h-4 text-indigo-500 shrink-0" />
                                <span className="text-xs font-medium">{text.deskTag}</span>
                              </div>
                              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800 col-span-2 sm:col-span-1">
                                <Snowflake className="w-4 h-4 text-blue-500 shrink-0" />
                                <span className="text-xs font-medium">{text.acTag}</span>
                              </div>
                            </div>
                          </div>
                        </ModalContent>
                        <ModalFooter>
                          <ModalCloseButton label={text.closeBtn} />
                          <ModalBookRedirectButton label={text.bookBtn} />
                        </ModalFooter>
                      </ModalBody>
                    </Modal>
                  </div>
                </div>
              </motion.div>

              {/* Right Column (Hero Picture Layout with Elegant Editorial Background & vertical text) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="relative bg-[#EAE3DB] dark:bg-neutral-900 p-8 sm:p-12 rounded-lg flex items-center justify-center min-h-[400px] sm:min-h-[500px]"
              >
                {/* Decorative Side Label oriented vertically */}
                <div className="absolute bottom-10 right-4 sm:right-6 writing-mode-vertical-rl font-sans text-[10px] uppercase tracking-[0.3em] text-brand-ink/40 dark:text-neutral-500">
                  Est. 2014 &bull; Boutique Comfort
                </div>

                {/* Primary Image container */}
                <div className="relative w-full max-w-md image-stack bg-white dark:bg-neutral-800 p-3 sm:p-4 shadow-2xl rounded-sm border border-brand-ink/5">
                  <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100 dark:bg-neutral-950">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeHeroIdx}
                        src={heroPhotos[activeHeroIdx].src}
                        alt={heroPhotos[activeHeroIdx].title}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent flex items-end p-4 z-10">
                      <div className="text-white w-full">
                        <span className="text-[10px] text-brand-amber block uppercase tracking-wider font-semibold">
                          {lang === "ru" ? "Семейный комфорт • Галерея" : "Family comfort • Gallery"}
                        </span>
                        <motion.span 
                          key={activeHeroIdx}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs font-medium font-serif italic block truncate"
                        >
                          {lang === "ru" ? heroPhotos[activeHeroIdx].titleRu : heroPhotos[activeHeroIdx].title}
                        </motion.span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Polaroid gallery previews underneath - growing one-by-one dynamically & interactive */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
                    {heroPhotos.map((photo, i) => {
                      const isActive = activeHeroIdx === i;
                      // Alternate rotation angles for playful authentic stack effect
                      const rotation = i === 0 ? -6 : i === 1 ? 6 : i === 2 ? -3 : 3;
                      return (
                        <motion.button
                          key={i}
                          onClick={() => setActiveHeroIdx(i)}
                          animate={{
                            scale: isActive ? 1.35 : 1,
                            rotate: isActive ? 0 : rotation,
                            y: isActive ? -8 : 0,
                            zIndex: isActive ? 30 : 10,
                          }}
                          whileHover={{
                            scale: isActive ? 1.4 : 1.15,
                            zIndex: 35
                          }}
                          transition={{ type: "spring", stiffness: 350, damping: 20 }}
                          className={`w-14 h-14 sm:w-16 sm:h-16 bg-white dark:bg-neutral-800 p-1 shadow-2xl rounded-sm overflow-hidden border-2 transition-colors duration-300 cursor-pointer ${
                            isActive ? "border-brand-terracotta" : "border-transparent"
                          }`}
                          title={lang === "ru" ? photo.titleRu : photo.title}
                        >
                          <div className="w-full h-full overflow-hidden rounded-xs">
                            <img 
                              src={photo.src} 
                              alt={photo.title} 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Features & Amenities Section */}
        <section id="features" className="py-16 md:py-24 bg-white/40 dark:bg-neutral-900/30 border-y border-brand-ink/10 dark:border-neutral-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-terracotta">
                {lang === "ru" ? "УДОБСТВА И СЕРВИС" : "EXQUISITE SERVICES"}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-light text-brand-ink dark:text-white mt-2">
                {text.amenitiesTitle}
              </h2>
              <p className="text-sm sm:text-base text-brand-ink/60 dark:text-neutral-400 mt-3 font-light">
                {text.amenitiesDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {/* Feature 1: Swimming Pool */}
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-cyan-50 dark:bg-cyan-950/40 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-6">
                  <Waves className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-brand-ink dark:text-white mb-2">
                  {lang === "ru" ? "Подогреваемый бассейн" : "Cozy Swimming Pool"}
                </h3>
                <p className="text-sm text-brand-ink/65 dark:text-neutral-400 leading-relaxed font-light">
                  {lang === "ru" 
                    ? "Чистый крытый бассейн с постоянной комфортной температурой. Прекрасный способ расслабиться утром или после насыщенного дня в городе."
                    : "An inviting swimming pool kept at optimal warm temperature year-round. Dive in for morning refreshers or evening relaxation."}
                </p>
              </div>

              {/* Feature 2: Finnish Sauna */}
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-brand-terracotta/10 dark:bg-brand-terracotta/20 flex items-center justify-center text-brand-terracotta mb-6">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-brand-ink dark:text-white mb-2">
                  {lang === "ru" ? "Финская сауна" : "Relaxing Sauna"}
                </h3>
                <p className="text-sm text-brand-ink/65 dark:text-neutral-400 leading-relaxed font-light">
                  {lang === "ru"
                    ? "Настоящая парная для вашего здоровья и восстановления сил. Идеально снимает стресс и наполняет тело лёгкостью."
                    : "Relieve your stress with a dedicated wellness zone sauna. Recharge body and mind in an ambiance of pure serenity."}
                </p>
              </div>

              {/* Feature 3: Air Conditioning */}
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                  <Snowflake className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-brand-ink dark:text-white mb-2">
                  {lang === "ru" ? "Климат-контроль" : "Air Conditioned Rooms"}
                </h3>
                <p className="text-sm text-brand-ink/65 dark:text-neutral-400 leading-relaxed font-light">
                  {lang === "ru"
                    ? "Все наши номера оборудованы мощными бесшумными кондиционерами для поддержания комфортной прохлады даже в самый жаркий краснодарский полдень."
                    : "Individual air conditioning units in each room. Escape the summer heat of Krasnodar and maintain your personalized ideal temperature."}
                </p>
              </div>

              {/* Feature 4: Secure Parking */}
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                  <ParkingCircle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-brand-ink dark:text-white mb-2">
                  {lang === "ru" ? "Охраняемая парковка" : "Free Secure Parking"}
                </h3>
                <p className="text-sm text-brand-ink/65 dark:text-neutral-400 leading-relaxed font-light">
                  {lang === "ru"
                    ? "Собственная закрытая парковка с круглосуточным видеонаблюдением. Ваш автомобиль находится в полной безопасности."
                    : "Dedicated closed parking area with continuous video monitoring. Enjoy your trip knowing your vehicle is completely protected."}
                </p>
              </div>

              {/* Feature 5: 24/7 Front Desk */}
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-brand-ink dark:text-white mb-2">
                  {lang === "ru" ? "Ресепшн 24/7" : "24/7 Support Service"}
                </h3>
                <p className="text-sm text-brand-ink/65 dark:text-neutral-400 leading-relaxed font-light">
                  {lang === "ru"
                    ? "Заселение в любое удобное время суток. Наш дружелюбный администратор готов помочь с любыми вопросами 24 часа в сутки."
                    : "Arrive whenever you want. Our staff is on site day and night to guarantee quick keys handovers and respond to your needs."}
                </p>
              </div>

              {/* Feature 6: Secure Payments */}
              <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-orange-50 dark:bg-orange-950/40 flex items-center justify-center text-brand-terracotta mb-6">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-brand-ink dark:text-white mb-2">
                  {text.secureCardTitle}
                </h3>
                <p className="text-sm text-brand-ink/65 dark:text-neutral-400 leading-relaxed font-light">
                  {text.secureCardDesc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Visual Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-terracotta">
                {lang === "ru" ? "ФОТОГАЛЕРЕЯ" : "HOTEL GALLERY"}
              </span>
              <h2 className="text-3xl font-serif font-light mt-2">
                {lang === "ru" ? "Взгляните на отель своими глазами" : "A Glimpse Into Your Perfect Stay"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {images.slice(0, 4).map((img, i) => (
                <div 
                  key={i} 
                  className="group relative h-72 overflow-hidden rounded-md border border-brand-ink/5 shadow-md bg-white dark:bg-neutral-800 p-2.5"
                >
                  <div className="w-full h-full overflow-hidden rounded-sm relative">
                    <img 
                      src={img.src} 
                      alt={img.alt} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-xs font-serif italic text-white">{img.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <Modal>
                <ModalTrigger className="inline-flex items-center gap-2 px-8 py-4 text-xs font-semibold tracking-widest uppercase text-white bg-brand-terracotta hover:bg-brand-terracotta/90 rounded-full shadow-lg cursor-pointer">
                  <Compass className="w-4 h-4 text-brand-amber animate-spin-slow" />
                  {text.viewGalleryBtn}
                </ModalTrigger>

                <ModalBody>
                  <ModalContent>
                    <div className="space-y-4">
                      <div className="text-center max-w-md mx-auto">
                        <span className="text-xs font-semibold uppercase tracking-widest text-brand-terracotta">
                          {text.subtitle}
                        </span>
                        <h3 className="text-3xl font-serif font-light text-brand-ink dark:text-white mt-1">
                          {text.tourTitle}
                        </h3>
                        <p className="text-xs text-brand-ink/60 dark:text-neutral-400 mt-2 font-light">
                          {text.tourDesc}
                        </p>
                      </div>

                      {/* Side-by-Side Images Gallery with hover animation */}
                      <div className="flex flex-wrap items-center justify-center gap-4 my-8 overflow-visible">
                        {images.map((img, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{
                              scale: 1.06,
                              y: -6,
                              zIndex: 10,
                              transition: { duration: 0.2, ease: "easeOut" }
                            }}
                            className="relative w-40 sm:w-48 aspect-[4/3] rounded-sm overflow-hidden border-4 border-white dark:border-neutral-800 shadow-md hover:shadow-xl cursor-pointer bg-neutral-100 dark:bg-neutral-900"
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex items-end p-2 sm:p-3">
                              <span className="text-[9px] sm:text-[11px] font-semibold text-white leading-tight w-full">
                                {img.title}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Bottom amenity info tags */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4">
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                          <Waves className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                          <span className="text-xs font-medium">{text.poolTag}</span>
                        </div>
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                          <Sparkles className="w-4 h-4 text-brand-amber shrink-0" />
                          <span className="text-xs font-medium">{text.saunaTag}</span>
                        </div>
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                          <ParkingCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span className="text-xs font-medium">{text.parkingTag}</span>
                        </div>
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800">
                          <Clock className="w-4 h-4 text-indigo-500 shrink-0" />
                          <span className="text-xs font-medium">{text.deskTag}</span>
                        </div>
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800 col-span-2 sm:col-span-1">
                          <Snowflake className="w-4 h-4 text-blue-500 shrink-0" />
                          <span className="text-xs font-medium">{text.acTag}</span>
                        </div>
                      </div>
                    </div>
                  </ModalContent>
                  <ModalFooter>
                    <ModalCloseButton label={text.closeBtn} />
                    <ModalBookRedirectButton label={text.bookBtn} />
                  </ModalFooter>
                </ModalBody>
              </Modal>
            </div>
          </div>
        </section>

        {/* Guest Reviews Section */}
        <section id="reviews" className="py-16 md:py-24 bg-[#EAE3DB]/30 dark:bg-neutral-900/10 border-t border-brand-ink/10 dark:border-neutral-900/40 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-terracotta">
                {lang === "ru" ? "ОТЗЫВЫ КЛИЕНТОВ" : "TESTIMONIALS"}
              </span>
              <h2 className="text-3xl font-serif font-light mt-2">
                {text.reviewsTitle}
              </h2>
              <p className="text-sm text-brand-ink/60 dark:text-neutral-400 mt-2 font-light">
                {text.reviewsDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Review 1 */}
              <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-0.5 text-brand-amber">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base font-serif italic text-brand-ink/80 dark:text-neutral-300 leading-relaxed">
                    {lang === "ru" 
                      ? "«Провела здесь три дня. Чистейший теплый бассейн и отличная финская сауна, где можно прекрасно прогреться после целого дня прогулок. Кондиционер в номере работает идеально и очень тихо. Заселили за 2 минуты, парковка под охраной.»"
                      : "“Stayed here for 3 days. Clean indoor pool and amazing Finnish sauna to warm up after exploring all day. Air conditioning is completely silent. Checked in within 2 minutes and loved the security for our car.”"}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-6 border-t border-brand-ink/10 dark:border-neutral-800/80 mt-6">
                  <div className="w-9 h-9 rounded-full bg-brand-terracotta/10 dark:bg-brand-terracotta/20 flex items-center justify-center font-bold text-xs text-brand-terracotta">
                    ЕК
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{lang === "ru" ? "Елена К." : "Elena K."}</h4>
                    <span className="text-[10px] text-brand-ink/40 dark:text-neutral-500 uppercase tracking-widest">{lang === "ru" ? "г. Сочи" : "Sochi"}</span>
                  </div>
                </div>
              </div>

              {/* Review 2 */}
              <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-0.5 text-brand-amber">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base font-serif italic text-brand-ink/80 dark:text-neutral-300 leading-relaxed">
                    {lang === "ru"
                      ? "«Прекрасная гостиница! Удобное расположение в Краснодаре на улице Архитекторов. Приехали в 3 часа ночи уставшие — встретили на ресепшене с улыбкой, сразу выдали карту от номера. Огромный плюс за закрытую парковку.»"
                      : "“Phenomenal hotel! Convenient position on Architects Street. We arrived at 3 AM exhausted, and the receptionist met us with a big smile, giving us room keys immediately. Secure parking area is a giant plus!”"}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-6 border-t border-brand-ink/10 dark:border-neutral-800/80 mt-6">
                  <div className="w-9 h-9 rounded-full bg-brand-terracotta/10 dark:bg-brand-terracotta/20 flex items-center justify-center font-bold text-xs text-brand-terracotta">
                    ДМ
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{lang === "ru" ? "Дмитрий М." : "Dmitry M."}</h4>
                    <span className="text-[10px] text-brand-ink/40 dark:text-neutral-500 uppercase tracking-widest">{lang === "ru" ? "г. Москва" : "Moscow"}</span>
                  </div>
                </div>
              </div>

              {/* Review 3 */}
              <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-brand-ink/5 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-0.5 text-brand-amber">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base font-serif italic text-brand-ink/80 dark:text-neutral-300 leading-relaxed">
                    {lang === "ru"
                      ? "«Семьёй отдыхали в просторном комфорт-номере. Очень уютно, чистая ванная, белоснежное белье. Дети в восторге от теплого бассейна. Безналичный расчет работает без перебоев, сразу выдают чеки. Обязательно вернемся!»"
                      : "“Had a family vacation in standard spacious rooms. Incredibly clean linen, beautiful bathrooms, and kids were ecstatic about the warm pool. Card payment processes smoothly. We will definitely come back!”"}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-6 border-t border-brand-ink/10 dark:border-neutral-800/80 mt-6">
                  <div className="w-9 h-9 rounded-full bg-brand-terracotta/10 dark:bg-brand-terracotta/20 flex items-center justify-center font-bold text-xs text-brand-terracotta">
                    АВ
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{lang === "ru" ? "Анна В." : "Anna V."}</h4>
                    <span className="text-[10px] text-brand-ink/40 dark:text-neutral-500 uppercase tracking-widest">{lang === "ru" ? "г. Санкт-Петербург" : "Saint Petersburg"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Booking Room Calculator & Address Block */}
        <section id="booking" className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Side: Dynamic Calculator Widget */}
              <div className="lg:col-span-7 bg-white dark:bg-neutral-900 p-6 sm:p-10 rounded-2xl border border-brand-ink/5 dark:border-neutral-800/80 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-3xl font-serif font-light text-brand-ink dark:text-white">
                    {text.bookingWidgetTitle}
                  </h3>
                  <p className="text-xs text-brand-ink/50 dark:text-neutral-400 mt-1 font-light">
                    {lang === "ru" 
                      ? "Задайте свои даты и количество гостей для мгновенного расчёта проживания" 
                      : "Adjust dates and guest numbers to calculate real-time reservation costs"}
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {!bookingSuccessId ? (
                    <motion.form 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleBookingSubmit} 
                      className="space-y-4"
                    >
                      {/* Dates Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-semibold text-brand-ink/40 dark:text-neutral-400 uppercase block mb-1.5 tracking-widest">
                            {text.checkIn}
                          </label>
                          <div className="relative">
                            <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-terracotta" />
                            <input
                              type="date"
                              value={checkIn}
                              onChange={(e) => setCheckIn(e.target.value)}
                              className="w-full pl-10 pr-3 py-3 rounded-xl border border-brand-ink/10 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:border-brand-terracotta transition-colors"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-brand-ink/40 dark:text-neutral-400 uppercase block mb-1.5 tracking-widest">
                            {text.checkOut}
                          </label>
                          <div className="relative">
                            <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-terracotta" />
                            <input
                              type="date"
                              value={checkOut}
                              onChange={(e) => setCheckOut(e.target.value)}
                              className="w-full pl-10 pr-3 py-3 rounded-xl border border-brand-ink/10 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:border-brand-terracotta transition-colors"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {/* Guest & Room Category */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-semibold text-brand-ink/40 dark:text-neutral-400 uppercase block mb-1.5 tracking-widest">
                            {text.guests}
                          </label>
                          <div className="relative">
                            <Users className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-terracotta" />
                            <select
                              value={guestCount}
                              onChange={(e) => setGuestCount(Number(e.target.value))}
                              className="w-full pl-10 pr-3 py-3 rounded-xl border border-brand-ink/10 dark:border-neutral-800 bg-brand-beige/25 dark:bg-neutral-900 text-sm focus:outline-none focus:border-brand-terracotta appearance-none cursor-pointer transition-colors"
                            >
                              {[1, 2, 3, 4, 5].map((g) => (
                                <option key={g} value={g}>
                                  {g} {lang === "ru" ? "чел." : g === 1 ? "person" : "people"}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-brand-ink/40 dark:text-neutral-400 uppercase block mb-1.5 tracking-widest">
                            {text.roomType}
                          </label>
                          <select
                            value={roomCategory}
                            onChange={(e) => setRoomCategory(e.target.value)}
                            className="w-full px-3 py-3 rounded-xl border border-brand-ink/10 dark:border-neutral-800 bg-brand-beige/25 dark:bg-neutral-900 text-sm focus:outline-none focus:border-brand-terracotta appearance-none cursor-pointer transition-colors"
                          >
                            <option value="standard">{text.standardRoom} (₽{roomPrices.standard}/夜)</option>
                            <option value="comfort">{text.comfortRoom} (₽{roomPrices.comfort}/夜)</option>
                            <option value="luxe">{text.luxeRoom} (₽{roomPrices.luxe}/夜)</option>
                            <option value="family">{text.familyRoom} (₽{roomPrices.family}/夜)</option>
                          </select>
                        </div>
                      </div>

                      {/* Customer Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-semibold text-brand-ink/40 dark:text-neutral-400 uppercase block mb-1.5 tracking-widest">
                            {lang === "ru" ? "Ваше Имя" : "Your Name"}
                          </label>
                          <input
                            type="text"
                            placeholder={lang === "ru" ? "Иван Иванов" : "John Doe"}
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full px-3.5 py-3 rounded-xl border border-brand-ink/10 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:border-brand-terracotta transition-colors"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-brand-ink/40 dark:text-neutral-400 uppercase block mb-1.5 tracking-widest">
                            {lang === "ru" ? "Номер телефона" : "Phone Number"}
                          </label>
                          <input
                            type="tel"
                            placeholder="+7 (999) 123-45-67"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            className="w-full px-3.5 py-3 rounded-xl border border-brand-ink/10 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:border-brand-terracotta transition-colors"
                            required
                          />
                        </div>
                      </div>

                      {/* Calculations summary preview with beige/cream cards */}
                      <div className="p-5 rounded-xl bg-[#FDF8F3] dark:bg-neutral-800/40 border border-brand-ink/5 dark:border-neutral-800 text-sm space-y-2">
                        <div className="flex justify-between text-xs text-brand-ink/40 dark:text-neutral-400">
                          <span>{lang === "ru" ? "Цена за 1 сутки (базовая):" : "Base price (1 night):"}</span>
                          <span>₽{roomPrices[roomCategory]}</span>
                        </div>
                        <div className="flex justify-between text-xs text-brand-ink/40 dark:text-neutral-400">
                          <span>{lang === "ru" ? "Количество ночей:" : "Nights:"}</span>
                          <span>{calculateDays()} {lang === "ru" ? "ночей" : "nights"}</span>
                        </div>
                        {guestCount > 2 && (
                          <div className="flex justify-between text-xs text-brand-ink/40 dark:text-neutral-400">
                            <span>{lang === "ru" ? "Доплата за доп. гостей:" : "Extra guests surcharge:"}</span>
                            <span>+15% / {lang === "ru" ? "чел" : "guest"}</span>
                          </div>
                        )}
                        <hr className="border-brand-ink/5 dark:border-neutral-800" />
                        <div className="flex justify-between font-bold text-brand-ink dark:text-neutral-200">
                          <span>{lang === "ru" ? "Общая стоимость:" : "Total Price:"}</span>
                          <span className="text-brand-terracotta font-serif text-lg">
                            ₽{Math.round(roomPrices[roomCategory] * calculateDays() * getPriceMultiplier(guestCount))}
                          </span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-full text-xs font-semibold tracking-widest uppercase text-white bg-brand-terracotta hover:bg-brand-terracotta/90 transition-colors shadow-md cursor-pointer"
                      >
                        {lang === "ru" ? "Оформить бронь" : "Confirm Booking Inquiry"}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10 space-y-4"
                    >
                      <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xl font-bold">{text.bookingSuccess}</h4>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto leading-relaxed">
                          {text.bookingSuccessDesc}
                          <strong className="font-mono text-brand-terracotta text-sm block mt-1.5 px-3 py-1 bg-brand-beige dark:bg-neutral-800 rounded inline-block">
                            {bookingSuccessId}
                          </strong>
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setBookingSuccessId(null);
                          setCustomerName("");
                          setCustomerPhone("");
                        }}
                        className="text-xs font-semibold text-brand-terracotta underline underline-offset-4 cursor-pointer"
                      >
                        {lang === "ru" ? "Создать другую бронь" : "Calculate another stay"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Side: Contact Cards, Coordinates, Yandex Map Button */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-2xl border border-brand-ink/5 dark:border-neutral-800/80 shadow-lg space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/40 block">
                    {text.addressTitle}
                  </span>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-terracotta mt-1 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-brand-ink dark:text-white">{text.location}</p>
                      <span className="text-[10px] text-brand-ink/40 dark:text-neutral-500 block mt-0.5">г. Краснодар, Россия • Индекс 350000</span>
                    </div>
                  </div>

                  <hr className="border-brand-ink/5 dark:border-neutral-800" />

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-brand-terracotta mt-1 shrink-0" />
                    <div>
                      <span className="text-[10px] text-brand-ink/40 dark:text-neutral-500 block uppercase tracking-widest">{lang === "ru" ? "Телефон ресепшн" : "Reception Desk"}</span>
                      <a href="tel:+79991234567" className="text-sm font-bold hover:underline block mt-0.5 text-brand-ink dark:text-white">+7 (999) 123-45-67</a>
                    </div>
                  </div>

                  <hr className="border-brand-ink/5 dark:border-neutral-800" />

                  {/* Dynamic Yandex maps redirect mock link */}
                  <a
                    href="https://yandex.ru/maps/?text=Краснодар+улица+Архитекторов+13"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full border border-brand-ink/15 dark:border-neutral-800 text-xs font-bold uppercase hover:bg-brand-ink/5 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <Compass className="w-4 h-4 text-brand-terracotta" />
                    {text.getDirections}
                  </a>
                </div>

                {/* Secure Card Payment Brand Badge card */}
                <div className="p-6 rounded-2xl bg-brand-ink text-brand-cream space-y-3.5 border border-brand-ink shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-400" />
                      <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-brand-cream/60">
                        Mir • Visa • MasterCard
                      </span>
                    </div>
                    <CreditCard className="w-5 h-5 text-brand-amber" />
                  </div>
                  <h4 className="text-sm font-serif italic text-brand-cream font-medium">
                    {lang === "ru" ? "Защищенный эквайринг" : "PCI-DSS Compliant Terminal"}
                  </h4>
                  <p className="text-[11px] text-brand-cream/60 leading-relaxed font-light">
                    {lang === "ru"
                      ? "Все транзакции шифруются SSL-протоколами. Предоставляем электронные кассовые чеки по ФЗ-54 сразу после списания средств."
                      : "We process instant, secured credit card payments under modern tokenization standards, issuing full legal digital invoices automatically."}
                  </p>
                </div>

                {/* Instant messengers quick contact */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100/10 dark:border-emerald-900/20 text-emerald-900 dark:text-emerald-400 text-xs font-semibold">
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    {lang === "ru" ? "Быстрая связь в Telegram / WhatsApp" : "Quick reach via Telegram / WhatsApp"}
                  </span>
                  <a 
                    href="https://t.me/hotel_rim_krasnodar_mock" 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] uppercase font-bold tracking-widest rounded-full transition-colors"
                  >
                    {lang === "ru" ? "ЧАТ" : "CHAT"}
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-brand-ink text-brand-cream border-t border-brand-ink/10 dark:border-neutral-900 py-16 text-xs font-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <div className="font-serif text-2xl font-bold tracking-tight text-brand-cream">
                  {lang === "ru" ? "РИМ" : "RIM"}
                  <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-light text-brand-terracotta ml-1.5">
                    Hotel
                  </span>
                </div>
              </div>

              <div className="text-center md:text-right space-y-1">
                <p className="text-brand-cream/60">© 2026 {lang === "ru" ? "Гостиница «РИМ» Краснодар" : "Hotel RIM Krasnodar"}. All rights reserved.</p>
                <p className="text-[10px] text-brand-cream/40 tracking-wider">
                  {lang === "ru" ? "ул. Архитекторов, 13, Краснодар, Россия" : "13 Architects St, Krasnodar, Russia"}
                </p>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}

// Reusable custom mini-components within the context of useModal for code splitting safety

function ModalCloseButton({ label }: { label: string }) {
  const { setOpen } = useModal();
  return (
    <button
      onClick={() => setOpen(false)}
      className="px-5 py-2.5 rounded-full border border-brand-ink/10 dark:border-neutral-800 text-brand-ink/80 dark:text-neutral-300 text-xs font-semibold uppercase tracking-wider hover:bg-brand-ink/5 dark:hover:bg-neutral-800 cursor-pointer transition-colors"
    >
      {label}
    </button>
  );
}

function ModalBookRedirectButton({ label }: { label: string }) {
  const { setOpen } = useModal();
  return (
    <button
      onClick={() => {
        setOpen(false);
        // Scroll to booking section smoothly
        const element = document.getElementById("booking");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }}
      className="px-5 py-2.5 rounded-full text-white bg-brand-terracotta hover:bg-brand-terracotta/90 text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all shadow-md"
    >
      {label}
    </button>
  );
}

