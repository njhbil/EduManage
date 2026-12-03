import type { Metadata, Viewport } from "next";
import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

const text = Wix_Madefor_Text({ subsets: ["latin"], variable: "--font", display: "swap" });
const display = Wix_Madefor_Display({ subsets: ["latin"], variable: "--font-head", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | EduManage" },
  description: site.description,
  openGraph: { type: "website", locale: "id_ID", siteName: site.name, title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${text.variable} ${display.variable}`}>
      <body>
        <a href="#konten" className="skip">
          Langsung ke isi
        </a>
        <Header />
        <main id="konten">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
