import arMessages from "@/messages/ar.json";
import enMessages from "@/messages/en.json";
import type { Locale } from "@/data/types";

export type SiteMessages = typeof enMessages;

export function getMessages(locale: Locale): SiteMessages {
  return locale === "ar" ? arMessages : enMessages;
}
