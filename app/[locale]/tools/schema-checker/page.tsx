import type { Metadata } from 'next';
import { PageHero, englishOnly } from '@/components/ui/Page';
import { SchemaChecker } from '@/components/tools/SchemaChecker';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'JSON-LD Syntax Checker', description: 'Check JSON-LD structured data for syntax errors, missing @context or @type and common omissions. Free, runs in your browser, nothing is uploaded.', path: '/tools/schema-checker' });
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (<><PageHero short eyebrow="Tool · Structured data" title="JSON-LD syntax checker." lede="Catch syntax errors and common structural omissions before you publish structured data." crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: 'JSON-LD Syntax Checker', path: '/tools/schema-checker' }]} /><section className="section section--tight"><div className="container"><SchemaChecker /></div></section></>);
}
