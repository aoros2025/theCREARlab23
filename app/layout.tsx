import './globals.css';
import { Montserrat } from 'next/font/google';
import Navbar from './components/Navbar';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
});

export const metadata = {
  title: 'CREAR Lab',
  description: 'Community Research Exploring Adolescent Resilience',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans bg-white text-gray-900">
        {/* Navbar stays fixed at the top */}
        <Navbar />

        {/* Main content starts below navbar */}
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
