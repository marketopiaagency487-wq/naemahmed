import type { Metadata } from "next";
import { Suspense } from "react";
import ThanksBody from "@/components/ThanksBody";
import { UI } from "@/lib/ui";

export const metadata: Metadata = { title: UI.en.thanks.metaTitle, robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <Suspense>
      <ThanksBody lang="en" />
    </Suspense>
  );
}
