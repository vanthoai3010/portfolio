import type { Metadata } from "next";
import { Chivo, Bodoni_Moda } from "next/font/google";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import "./globals.css";
import Providers from "./providers";

const chivo = Chivo({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio | Web3 Developer",
  description:
    "Exploring the intersection of blockchain technology, decentralized applications, and creative design. A premium Web3 portfolio experience.",
  keywords: ["Web3", "Portfolio", "Blockchain", "DApp", "Developer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${chivo.variable} ${bodoni.variable} antialiased`}>
      <head>
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body>
        <AppRouterCacheProvider>
          <Providers>{children}</Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
