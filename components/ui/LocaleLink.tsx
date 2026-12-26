'use client';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';

const SKIP = /^\/(fr(\/|$|[?#])|api\/|media\/|_next\/|brand\/|scene\/|fonts\/)/;

/** Prefix an internal path with /fr when the visitor is on a French page. */
export function localizeHref(href: string, fr: boolean) {
  if (!fr || !href.startsWith('/') || href.startsWith('//') || SKIP.test(href)) return href;
  return href === '/' ? '/fr' : /^\/[?#]/.test(href) ? `/fr${href.slice(1)}` : `/fr${href}`;
}

export const isFrPath = (p: string | null | undefined) => /^\/fr(\/|$)/.test(p || '');

/** Drop-in replacement for next/link that keeps French visitors on French pages. */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const fr = isFrPath(usePathname());
  return <NextLink href={typeof href === 'string' ? localizeHref(href, fr) : href} {...rest} />;
}
