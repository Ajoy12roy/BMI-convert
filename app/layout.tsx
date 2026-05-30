import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BMI Calculator | RGB Edition',
  description: 'A modern animated BMI calculator built with Next.js and TypeScript',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="rgb-bg"></div>
        <div className="rgb-orb orb-1"></div>
        <div className="rgb-orb orb-2"></div>
        <div className="rgb-orb orb-3"></div>
        {children}
      </body>
    </html>
  );
}
