import Link from 'next/link';
// No analytics or advertising cookies are set by this site; the preferences page explains
// what is stored and is where a consent manager will live if tracking is ever approved.
export function CookieButton() { return <Link href="/cookies">Cookie Preferences</Link>; }
