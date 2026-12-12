import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import HybridPortfolioChat from '@/components/hybrid-portfolio-chat';

export const metadata: Metadata = {
  title: 'Vikash Kumar | AI Engineer & Software Developer',
  description:
    'Explore Vikash Kumar portfolio: machine learning, healthcare AI, AI agents, full-stack development, Salesforce CRM and quantitative analytics.',
  keywords: [
    'Vikash Kumar',
    'AI Engineer',
    'Machine Learning',
    'Software Developer',
    'Healthcare AI',
    'Python',
    'PyTorch',
    'FastAPI',
    'React',
    'Salesforce'
  ],
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <HybridPortfolioChat />
        <Toaster />
      </body>
    </html>
  );
}