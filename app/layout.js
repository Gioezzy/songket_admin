import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
});

export const metadata = {
  title: 'SongketAI - Admin Panel',
  description: 'Manage users, categories, and generated motif histories.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${outfit.variable} font-sans`}>
      <body className="bg-brand-dark text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
