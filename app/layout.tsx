import type { Metadata } from "next";
import { BriefProvider } from "@/components/BriefProvider";
import { CloseDialogsOnNavigate } from "@/components/CloseDialogsOnNavigate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quantara Social — Creative & social media agency in Sri Lanka",
  description:
    "Social strategy, content production and paid campaigns for brands in Sri Lanka and beyond. Explore Quantara Social’s creative work and start a project.",
  icons: { icon: "/assets/q.webp" },
  openGraph: {
    title: "Quantara Social — Built for attention.",
    images: ["/assets/hero.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <BriefProvider>
          <CloseDialogsOnNavigate />
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
        </BriefProvider>
      </body>
    </html>
  );
}
