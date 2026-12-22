import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'OmniView AI — YouTube + AI Workspace', description: 'A unified YouTube discovery and AI chat workspace.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
