import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard";

export const metadata: Metadata = {
  title: "Portfolio dashboard",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <Dashboard />;
}
