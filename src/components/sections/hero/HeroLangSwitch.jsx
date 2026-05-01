"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { normalizeLocale } from "@/lib/i18n";
import styles from "@/styles/sections/heroTopBar.module.css";

function readLanguageCookie() {
  if (typeof document === "undefined") return "mn";
  const m = document.cookie.match(/(?:^|;\s*)language=([^;]*)/);
  return normalizeLocale(m?.[1] ?? "mn");
}

/** Topbar баруун — `language` cookie (mn | en), `router.refresh()`. */
export default function HeroLangSwitch() {
  const router = useRouter();
  const [locale, setLocale] = useState("mn");

  useEffect(() => {
    setLocale(readLanguageCookie());
  }, []);

  const pick = useCallback(
    (code) => {
      const next = normalizeLocale(code);
      document.cookie = `language=${next};path=/;max-age=31536000;SameSite=Lax`;
      setLocale(next);
      router.refresh();
    },
    [router],
  );

  return (
    <div className={styles.langSwitch} role="group" aria-label="Хэл сонгох">
      <button
        type="button"
        className={locale === "mn" ? styles.langBtnActive : styles.langBtn}
        onClick={() => pick("mn")}
        aria-pressed={locale === "mn"}
      >
        MN
      </button>
      <span className={styles.langSep} aria-hidden>
        |
      </span>
      <button
        type="button"
        className={locale === "en" ? styles.langBtnActive : styles.langBtn}
        onClick={() => pick("en")}
        aria-pressed={locale === "en"}
      >
        ENG
      </button>
    </div>
  );
}
