import type { Metadata } from "next";
import Dashboard from "../../dashboard/page";
import { pageMeta } from "@/lib/seo";

const T = {
  en: { title: "Sample visibility dashboard", desc: "Explore a sample report with illustrative search and AI visibility data." },
  fr: { title: "Exemple de tableau de bord de visibilité", desc: "Explorez un exemple de rapport avec des données illustratives de visibilité en recherche et en IA." },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === "fr" ? "fr" : "en"];
  return { ...pageMeta({ title: t.title, description: t.desc, path: "/client-access/preview", locale: locale === "fr" ? "fr" : "en" }), robots: { index: false, follow: false } };
}

export default async function Preview({
  searchParams,
  params,
}: {
  searchParams: Promise<{ tab?: string }>;
  params: Promise<{ locale: string }>;
}) {
  const tab =
    (await searchParams).tab === "performance" ? "performance" : "orders";
  return <Dashboard
      searchParams={Promise.resolve({ preview: "1", tab })}
      params={params}
    />;
}
