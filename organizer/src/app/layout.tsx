import { Toaster } from "sonner";
import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "MeetPoint | Etkinlik ve Bilet Yönetimi",
  description:
    "Etkinlik oluştur, bilet sat, QR ile giriş kontrolü yap — MeetPoint SaaS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider>
          <LocaleProvider>
            {children}
            <Toaster richColors position="bottom-center" closeButton />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
