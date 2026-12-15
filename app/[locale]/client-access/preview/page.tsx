import Dashboard from "../../dashboard/page";
import { pageMeta } from "@/lib/seo";
export const metadata = {
  ...pageMeta({
    title: "Sample visibility dashboard",
    description:
      "Explore a sample report with illustrative search and AI visibility data.",
    path: "/client-access/preview",
  }),
  robots: { index: false, follow: false },
};
export default function Preview() {
  return <Dashboard searchParams={Promise.resolve({ preview: "1" })} />;
}
