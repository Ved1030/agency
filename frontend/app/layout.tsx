import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'VPVM — Building Digital Experiences That Drive Growth',
    template: '%s — VPVM',
  },
  description:
    'VPVM is a premium software development agency crafting bespoke web applications, dashboards, e-commerce stores, and digital experiences.',
  keywords: [
    'software development agency',
    'web development',
    'next.js development',
    'react development',
    'e-commerce development',
    'dashboard development',
    'vpvm',
  ],
  authors: [{ name: 'VPVM Agency' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'VPVM',
    title: 'VPVM — Building Digital Experiences That Drive Growth',
    description:
      'Premium software development agency building bespoke web applications, dashboards, and digital experiences.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VPVM — Building Digital Experiences That Drive Growth',
    description:
      'Premium software development agency building bespoke web applications, dashboards, and digital experiences.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('vpvm-theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                  }
                  document.documentElement.classList.toggle('dark', theme === 'dark');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
