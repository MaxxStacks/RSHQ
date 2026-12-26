'use client';
import { usePathname } from 'next/navigation';
import Link, { isFrPath } from '@/components/ui/LocaleLink';
// No analytics or advertising cookies are set by this site; the preferences page explains
// what is stored and is where a consent manager will live if tracking is ever approved.
export function CookieButton() { const fr = isFrPath(usePathname()); return <Link href="/cookies">{fr ? 'Préférences de témoins' : 'Cookie Preferences'}</Link>; }
