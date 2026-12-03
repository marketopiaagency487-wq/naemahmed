import type { Viewport } from "next";
import "../globals.css";
import RootShell from "@/components/RootShell";

export const viewport: Viewport = { themeColor: "#121212", width: "device-width", initialScale: 1 };

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ar">{children}</RootShell>;
}
