import "./globals.css";
import type { Metadata } from "next";
import faviconImg from "@/../public/logo-32x32.png";

const siteUrl = "https://harutaka.github.io/fumiduki-detective";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "文月探偵事務所 - 浮気調査や素行調査等",
  description: "当事務所は浮気調査や素行調査などの調査サービスを提供します。",
  icons: faviconImg.src,
  openGraph: {
    type: "website",
    title: "文月探偵事務所",
    url: `${siteUrl}/`,
    description: "当事務所は浮気調査や素行調査などの調査サービスを提供します。",
    images: [{ url: `${siteUrl}/detective_overview.jpg` }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
