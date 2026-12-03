import ReadyPage from "@/components/ReadyPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "ready");

export default function Page() {
  return <ReadyPage lang="en" />;
}
