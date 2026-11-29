import type { ReactNode } from 'react';
import '../styles.css';

export default async function Layout({ children, params }: {
  children: ReactNode;
  params: Promise<{ route?: string[] }>;
}) {
  const { route } = await params;
  return <html lang={route?.[0] === 'en' ? 'en' : 'tr'}><body>{children}</body></html>;
}
