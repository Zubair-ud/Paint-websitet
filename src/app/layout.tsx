import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";
import SchemaOrg from "@/components/SchemaOrg";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Prime Coat Expert | Premium Wall Paint & Renovation Services Faisalabad",
  description: "Prime Coat Expert offers premium wall paint, furniture polish, house renovation, and interior finishing services in Faisalabad, Pakistan. Professional painters and renovation experts.",
  keywords: ["Wall paint services Faisalabad", "House renovation Faisalabad", "Furniture polish Faisalabad", "Paint contractor Faisalabad", "House paint experts Pakistan"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <SchemaOrg />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
