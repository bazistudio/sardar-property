// app/layout.tsx - FIXED
import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from '../lib/context/AuthContext'; // REMOVE COMMENT

export const metadata: Metadata = {
  title: 'Sardar Property - Digital Platform',
  description: 'Transforming traditional property business to AI-powered digital platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AuthProvider> {/* WRAP EVERYTHING IN AuthProvider */}
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}