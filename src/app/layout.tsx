import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { OrgProvider } from "@/context/OrgContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { getOrgName } from "@/actions/config";

export const dynamic = 'force-dynamic';

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["600"],
});

export async function generateMetadata(): Promise<Metadata> {
  const orgName = await getOrgName();
  return {
    title: `${orgName} | The Future of Dominance`,
    description: `The official portal of ${orgName}. Real-time warfare data, matches, rosters, and exclusive drops.`,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgName = await getOrgName();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-[#e5e2e1]">
        <OrgProvider initialOrgName={orgName}>
          <CartProvider>
            <Navbar />
            <main className="flex-grow pt-20">{children}</main>
            <CartDrawer />
            <Footer />
          </CartProvider>
        </OrgProvider>
      </body>
    </html>
  );
}
