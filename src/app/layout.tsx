import type { Metadata } from "next";
import { Vazirmatn, Outfit } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CodeRain } from "@/components/CodeRain";
import { ScrollReveal } from "@/components/ScrollReveal";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "طاها احمدی | Taha Ahmadi",
  description:
    "پورتفولیو شخصی طاها احمدی - طراح و توسعه‌دهنده وب / Personal portfolio of Taha Ahmadi - Web Designer & Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-theme="dark"
      className={`${vazirmatn.variable} ${outfit.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <ScrollReveal />
            <div className="relative min-h-screen flex flex-col overflow-x-hidden">
              <div className="page-grid fixed inset-0 pointer-events-none opacity-60" />
              <CodeRain />
              <div className="glow-orb fixed top-[-120px] right-[-80px] h-[320px] w-[320px] bg-accent/10" />
              <div className="glow-orb fixed top-[22%] left-[14%] h-[260px] w-[260px] bg-accent-2/[0.15]" />
              <div className="glow-orb fixed bottom-[10%] left-[-100px] h-[320px] w-[320px] bg-accent-2/[0.22]" />
              <Header />
              <main className="relative flex-1 pt-[76px] sm:pt-24">{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
