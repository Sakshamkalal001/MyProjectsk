"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname === "/admin" || pathname.startsWith("/admin/");
  return (
    <>
      {!isDashboard && <Navbar />}
      <main id="main" className="flex-1">{children}</main>
      {!isDashboard && <Footer />}
    </>
  );
}
