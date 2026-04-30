const i18nConfig = {
  i18n: {
    defaultLocale: "mn",
    locales: ["mn", "en", "ru", "jp", "ko", "cn"],
  },
  fallbackLng: "mn",
  reloadOnPrerender: process.env.NODE_ENV === "development",
};

module.exports = i18nConfig;
