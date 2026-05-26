import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap"
});

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  variable: "--font-noto-serif-jp",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "株式会社けいアイランド | 都心マンション投資LP",
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: [
    "都心マンション投資",
    "不動産投資",
    "港区 マンション",
    "AI地価予測",
    "非公開物件",
    "富裕層 資産運用"
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "株式会社けいアイランド | 都心マンション投資LP",
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "都心マンション投資を訴求する高級感のあるLPイメージ"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "株式会社けいアイランド | 都心マンション投資LP",
    description: siteConfig.description,
    images: [siteConfig.ogImage]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  category: "real estate"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A1E3F"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJp.variable} ${notoSerifJp.variable} overflow-x-hidden antialiased`}>
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-navy"
        >
          本文へ移動
        </a>
        {children}
      </body>
    </html>
  );
}
