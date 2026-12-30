"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "tl";

const STORAGE_KEY = "iamsariayahin-locale";

const dictionary = {
  en: {
    town: "Town",
    heritage: "Heritage",
    history: "History",
    barangays: "Barangays",
    culture: "Culture",
    explore: "Explore",
    community: "Community",
    laws: "Laws",
    discover: "Discover",
    search: "Search",
    planVisit: "Plan a visit",
    skip: "Skip to content",
    language: "Language",
    walk: "Walk the heritage zone",
    eat: "Eat and feast",
    live: "Live here",
    walkBody: "Church, Art Deco houses, passport, and the cultural-property map.",
    eatBody: "Agawan, pinagong, the town calendar, and pasalubong stops.",
    liveBody: "Hotlines, fares, barangays, and the legislative desk.",
    galleryTitle: "Licensed views of the town",
    fullGallery: "Full gallery",
    startHere: "Start here",
  },
  tl: {
    town: "Bayan",
    heritage: "Pamana",
    history: "Kasaysayan",
    barangays: "Mga barangay",
    culture: "Kultura",
    explore: "Tuklasin",
    community: "Komunidad",
    laws: "Batas",
    discover: "Tuklas",
    search: "Hanapin",
    planVisit: "Magplano",
    skip: "Lumaktaw sa nilalaman",
    language: "Wika",
    walk: "Lakarin ang heritage zone",
    eat: "Kumain at magpista",
    live: "Manirahan dito",
    walkBody: "Simbahan, Art Deco na bahay, passport, at mapa ng yamang kultura.",
    eatBody: "Agawan, pinagong, kalendaryo ng bayan, at pasalubong.",
    liveBody: "Hotline, pamasahe, barangay, at talaan ng batas.",
    galleryTitle: "Mga larawang may lisensya ng bayan",
    fullGallery: "Buong gallery",
    startHere: "Magsimula rito",
  },
} as const;

type Dictionary = { [K in keyof (typeof dictionary)["en"]]: string };

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "tl" || stored === "en") setLocaleState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "tl" ? "tl" : "en";
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale: setLocaleState,
      t: dictionary[locale],
    }),
    [locale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) {
    return {
      locale: "en" as Locale,
      setLocale: () => undefined,
      t: dictionary.en,
    };
  }
  return value;
}
