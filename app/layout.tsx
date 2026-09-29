import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import LiveActivityTicker from '@/components/LiveActivityTicker';
import MobileTabBar from '@/components/MobileTabBar';
import CursorEmberTrail from '@/components/CursorEmberTrail';
import './globals.css';

export const metadata: Metadata = {
  title: 'Git Club Challenge Arena | CSPIT CHARUSAT',
  description:
    'Git Club Challenge Arena — A gamified wizarding platform for first-year students to discover coding, web, design, and git challenges, submit solutions, earn House Points, and climb the Hall of Wizards.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-navy-950 text-navy-200 antialiased flex flex-col">
        <CursorEmberTrail />
        <Navbar />
        <LiveActivityTicker />
        <main className="flex-1">{children}</main>
        <MobileTabBar />
      </body>
    </html>
  );
}
