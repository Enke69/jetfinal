"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import TopBar from "./TopBar";
import FooterSection from "@/components/sections/footer/FooterSection";

export default function LayoutShell({ children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) return <>{children}</>;

  return (
    <>
      <TopBar />
      <Navbar />
      {children}
      <FooterSection />
    </>
  );
}
