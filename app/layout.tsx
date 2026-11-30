import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'ARTIST WORLD HQ', description: 'A creative home for every artist, era, website, and merchandise collection.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
