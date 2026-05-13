import { Crimson_Pro, Inter } from "next/font/google";
import { NoticeBar } from "@/components/layout/notice-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "VKR Group of Institutions | Engineering & Polytechnic",
  description: "Quality technical education in Gudivada. Explore our Engineering and Polytechnic programs.",
  icons: {
    icon: "/images/LogoVKRENGG2025.png",
    apple: "/images/LogoVKRENGG2025.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${crimsonPro.variable} ${inter.variable} font-sans antialiased`}>
        <NoticeBar />
        <Navbar />
        <main className="min-h-[calc(100vh-8rem)] flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
