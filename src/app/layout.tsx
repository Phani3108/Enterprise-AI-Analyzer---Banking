import type { Metadata } from 'next';
import ThemeRegistry from '@/components/ThemeRegistry';
import './globals.css';

export const metadata: Metadata = {
  title: 'Enterprise AI Adoption Analyzer',
  description: 'Evaluate AI readiness and generate strategic adoption roadmaps for financial institutions',
  authors: [{ name: 'Phani Marupaka', url: 'https://linkedin.com/in/phani-marupaka' }],
  creator: 'Phani Marupaka',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
        <footer
          style={{
            width: '100%',
            textAlign: 'center',
            padding: '24px 16px 18px',
            borderTop: '1px solid rgba(41,98,255,0.08)',
            background: 'rgba(245,247,255,0.85)',
          }}
        >
          <a
            href="https://linkedin.com/in/phani-marupaka"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '0.72rem',
              color: '#64748B',
              textDecoration: 'none',
              fontWeight: 500,
              letterSpacing: '0.01em',
            }}
          >
            Created &amp; developed by Phani Marupaka
          </a>
          <p
            style={{
              fontSize: '0.62rem',
              color: '#94A3B8',
              marginTop: '4px',
              letterSpacing: '0.01em',
            }}
          >
            © {new Date().getFullYear()} All rights reserved. Unauthorized reproduction or distribution is strictly prohibited.
          </p>
        </footer>
      </body>
    </html>
  );
}
