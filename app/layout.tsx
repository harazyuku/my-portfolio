import type { Metadata } from "next";
import { DotGothic16 } from "next/font/google";
import PageShuffleEffect from "@/components/PageShuffleEffect";
import "./globals.css";

// Same font the blog loaded from Google Fonts in app.blade.php.
const dotGothic16 = DotGothic16({
  weight: "400",
  variable: "--font-dotgothic",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IKEHARA PRESS",
  description:
    "池原優斗による個人ニュースサイト。Web開発・上京生活・日々の出来事を不定期更新中。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${dotGothic16.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <PageShuffleEffect />
        {children}
      </body>
    </html>
  );
}
