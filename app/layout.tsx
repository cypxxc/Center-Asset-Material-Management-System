import type { Metadata } from "next";
import { Charm, Noto_Serif_Thai } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const charm = Charm({
  weight: ["400", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-charm",
  display: "swap",
});

const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-noto-serif-thai",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portal — เขตสุขภาพที่ 7",
    template: "%s | Portal",
  },
  description: "Portal — ระบบบริหารจัดการวัสดุและสินทรัพย์ส่วนกลาง เขตสุขภาพที่ 7 กระทรวงสาธารณสุข",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${charm.variable} ${notoSerifThai.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
