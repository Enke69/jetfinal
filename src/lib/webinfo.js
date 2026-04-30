import { cache } from "react";
import { normalizeLocale } from "@/lib/i18n";

const DEFAULT_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const DEFAULT_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1/public";
const DEFAULT_UPLOADS_URL =
  process.env.NEXT_PUBLIC_UPLOADS_URL || `${DEFAULT_SITE_URL.replace(/\/$/, "")}/uploads`;

const trimSlash = (value) => String(value || "").replace(/\/+$/, "");

const toAbsoluteUrl = (value, baseUrl = DEFAULT_SITE_URL) => {
  if (!value) return "";
  const input = String(value).trim();
  if (!input) return "";
  if (/^https?:\/\//i.test(input)) return input;
  const normalized = input.replace(/^\/+/, "");
  return `${trimSlash(baseUrl)}/${normalized}`;
};

const toAssetUrl = (value) => {
  if (!value) return "";
  const input = String(value).trim();
  if (!input) return "";
  if (/^https?:\/\//i.test(input)) return input;
  if (input.startsWith("/")) return toAbsoluteUrl(input, DEFAULT_SITE_URL);
  return `${trimSlash(DEFAULT_UPLOADS_URL)}/${input}`;
};

const safeFetchJson = async (url) => {
  try {
    const response = await fetch(url, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
};

const getWebInfoInternal = async (locale) => {
  const lang = normalizeLocale(locale);
  const [corePayload, translationPayload] = await Promise.all([
    safeFetchJson(`${trimSlash(DEFAULT_API_URL)}/webinfo`),
    safeFetchJson(`${trimSlash(DEFAULT_API_URL)}/webinfo/lang/${lang}`),
  ]);

  const coreData = corePayload?.data || {};
  const translationData = translationPayload?.data || coreData?.translation || {};
  const core = coreData?.core || coreData || {};
  const translation = { ...(coreData?.translation || {}), ...translationData };
  const seo = translation?.seo || {};

  return {
    locale: lang,
    siteUrl: trimSlash(core.siteUrl || DEFAULT_SITE_URL),
    title: translation.siteTitle || seo.metaTitle || "jettest",
    description:
      seo.metaDescription || translation.shortDescription || "jettest",
    favicon: toAssetUrl(translation.favicon || core.favicon),
    ogImage: toAssetUrl(seo.ogImage || seo.twitterImage),
    twitterImage: toAssetUrl(seo.twitterImage || seo.ogImage),
    canonicalUrl: toAbsoluteUrl(seo.canonicalUrl || "/", core.siteUrl || DEFAULT_SITE_URL),
  };
};

export const getWebInfo = cache(getWebInfoInternal);
