import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Programming and web development articles from Saksham Kalal.",
};

export default function BlogPage() {
  return <BlogIndex />;
}
