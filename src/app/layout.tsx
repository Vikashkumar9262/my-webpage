import HybridPortfolioChat from '@/components/hybrid-portfolio-chat';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Vikash Kumar | AI/ML & Full-Stack Software Engineering',
  description: 'Portfolio of Vikash Kumar: AI and machine learning, full-stack applications, Salesforce CRM automation, data analytics and quantitative research projects.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-headline antialiased">
        {children}
        <HybridPortfolioChat />
        <Toaster />
      </body>
    </html>
  );
}
