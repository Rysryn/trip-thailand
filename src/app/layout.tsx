import type { Metadata, Viewport } from 'next';
import 'leaflet/dist/leaflet.css';
import '../index.css';

export const metadata: Metadata = {
  title: 'Thailand: city and coast, 7 days | Trip guide and planner',
};

export const viewport: Viewport = {
  themeColor: '#0F2036',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Fonts: Barlow Condensed (signage headings) + Sarabun (body) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Sarabun:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink-100 text-ink-900 font-sans antialiased">{children}</body>
    </html>
  );
}
