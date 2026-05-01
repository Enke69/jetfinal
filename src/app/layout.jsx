import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";
import LayoutShell from "@/components/layout/LayoutShell";
import { cookies } from "next/headers";
import { detectLocaleFromCookieStore } from "@/lib/i18n";
import { getWebInfo } from "@/lib/webinfo";

export async function generateMetadata() {
  const cookieStore = await cookies();
  const locale = detectLocaleFromCookieStore(cookieStore);
  const webInfo = await getWebInfo(locale);

  const title = webInfo.title || "jettest";
  const description = webInfo.description || "jettest";
  const baseUrl = webInfo.siteUrl || "http://localhost:3000";
  const ogImage = webInfo.ogImage || `${baseUrl}/images/banner-image.png`;
  const favicon = webInfo.favicon || "/favicon.ico";

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    icons: {
      icon: favicon,
      shortcut: favicon,
      apple: favicon,
    },
    openGraph: {
      title,
      description,
      url: "/",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [webInfo.twitterImage || ogImage],
    },
    alternates: {
      canonical: webInfo.canonicalUrl || "/",
    },
  };
}

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const locale = detectLocaleFromCookieStore(cookieStore);

  return (
    <html lang={locale}>
      <body className="min-vh-100 d-flex flex-column">
        <BootstrapClient />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
