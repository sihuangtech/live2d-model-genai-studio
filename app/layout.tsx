import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Live2D Model GenAI Studio',
  description: 'AI-powered tool for generating Live2D VTuber model assets using Google Gemini',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
