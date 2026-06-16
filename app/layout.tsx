import type { Metadata } from "next";
import { Inter, Google_Sans_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const googleSansCode = Google_Sans_Code({
  variable: "--font-google-sans-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "valOS",
  description: "Valentine's personal website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${googleSansCode.variable} h-full antialiased`}
    >
      <body className="h-screen w-screen">
        {children}
      </body>
    </html>
  );
}
