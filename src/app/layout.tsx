import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";
import "./globals.css";

const font = Inter({ subsets: ["latin"], variable: "--font", display: "swap", axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | EduManage" },
  description: site.description,
  openGraph: { type: "website", locale: "id_ID", siteName: site.name, title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f7",
  viewportFit: "cover",
};

const themeScript = `try{var t=localStorage.getItem("tema");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={font.variable} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#konten" className="skip">
          Langsung ke isi
        </a>
        <Header />
        <main id="konten">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
