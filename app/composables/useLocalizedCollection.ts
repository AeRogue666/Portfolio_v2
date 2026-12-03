import type { Collections } from "@nuxt/content";

type BaseCollectionName =
  | "articles"
  | "projects"
  | "experiments"
  | "about"
  | "clients"
  | "services"
  | "landing"
  | "content";

export function useLocalizedCollection<T extends BaseCollectionName>(
  name: T,
  overrideLocale?: "fr" | "en",
) {
  const { locale } = useI18n();
  const activeLocale = (overrideLocale ?? locale.value) as "fr" | "en";

  const collectionName = `${name}_${activeLocale}` as `${T}_${"fr" | "en"}`;
  return queryCollection(collectionName as keyof Collections) as ReturnType<
    typeof queryCollection<`${T}_fr`>
  >;
}
