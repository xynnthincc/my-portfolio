import { common, type CommonDictionary } from "@/content/en/common";
import { home, type HomeDictionary } from "@/content/en/home";
import { about, type AboutDictionary } from "@/content/en/about";
import { contact, type ContactDictionary } from "@/content/en/contact";
import type { Locale } from "@/lib/i18n/config";

export function getDictionary(locale: Locale) {
  return {
    common: common[locale] as CommonDictionary,
    home: home[locale] as HomeDictionary,
    about: about[locale] as AboutDictionary,
    contact: contact[locale] as ContactDictionary,
  };
}

export type Dictionary = ReturnType<typeof getDictionary>;
