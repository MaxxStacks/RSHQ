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
export default async function Preview({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const tab =
    (await searchParams).tab === "performance" ? "performance" : "orders";
  return <Dashboard searchParams={Promise.resolve({ preview: "1", tab })} />;
}
