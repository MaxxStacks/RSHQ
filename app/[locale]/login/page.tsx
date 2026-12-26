import { redirect } from 'next/navigation';
export default async function Login({ params }: { params: Promise<{ locale: string }> }) { const { locale } = await params; redirect(locale === 'fr' ? '/fr/client-access' : '/client-access'); }
