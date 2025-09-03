import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'РУПОИ - Республиканское унитарное предприятие ортопедических изделий',
  description: 'Система управления производством протезно-ортопедических изделий',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-gray-50 font-sans">
        <Header />
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}