export const SUPPORTED_LOCALES = ["mn", "en", "ru", "jp", "ko", "cn"];

const DEFAULT_LOCALE = "mn";

export const normalizeLocale = (value) => {
  const locale = String(value || "")
    .trim()
    .toLowerCase();
  if (locale === "eng") return "en";
  return SUPPORTED_LOCALES.includes(locale) ? locale : DEFAULT_LOCALE;
};

export const detectLocaleFromCookieStore = (cookieStore) => {
  const raw = cookieStore?.get("language")?.value;
  return normalizeLocale(raw);
};

export const i18nConfig = {
  defaultLocale: DEFAULT_LOCALE,
  locales: SUPPORTED_LOCALES,
};
