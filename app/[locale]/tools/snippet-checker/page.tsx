import type { Metadata } from 'next';
import { PageHero, englishOnly } from '@/components/ui/Page';
import { SnippetChecker } from '@/components/tools/SnippetChecker';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Title Tag & Meta Description Checker', description: 'Draft title tags and meta descriptions with practical length guidance and an approximate search snippet preview. Free and runs entirely in your browser.', path: '/tools/snippet-checker' });
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (<><PageHero short eyebrow="Tool · On-page" title="Title & description checker." lede="Write snippets that are specific, accurate and likely to display in full." crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: 'Title & Description Checker', path: '/tools/snippet-checker' }]} /><section className="section section--tight"><div className="container"><SnippetChecker /></div></section></>);
}
