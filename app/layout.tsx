import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Calligraphy | Elegant Handcrafted Art',
  description: 'Order bespoke calligraphy or purchase ready-made pieces.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className="bg-white text-black dark:bg-black dark:text-white antialiased">
        {children}
      </body>
    </html>
  );
}


