import type { Collections } from "@nuxt/content";

export function useLocalizedCollection<T extends "services" | "articles" | "projects" | "experiments" | "about" | "clients" | "landing" | "content">(baseName: T) {
  const { locale } = useI18n();
  const name = (locale.value === "en" ? `${baseName}_en` : `${baseName}_fr`) as `${T}_fr`;
  return queryCollection(name)
}
