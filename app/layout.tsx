import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Dancing_Script } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Selamat Ulang Tahun Teruntuk Kamu ❤️ | Surat Cinta Digital",
  description: "Sebuah ucapan ulang tahun spesial dan hangat berisi kenangan, doa, dan cinta yang tulus untuk orang tersayang.",
  keywords: ["ucapan ulang tahun", "happy birthday", "surat cinta digital", "birthday greeting"],
  openGraph: {
    title: "Selamat Ulang Tahun Teruntuk Kamu ❤️",
    description: "Surat ucapan ulang tahun spesial untuk orang tersayang.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${playfair.variable} ${dancingScript.variable} h-[100dvh] overflow-hidden antialiased`}
    >
      <body className="h-[100dvh] overflow-hidden flex flex-col justify-between selection:bg-pink-200 selection:text-pink-900 bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 font-sans">
        {children}
      </body>
    </html>
  );
}
