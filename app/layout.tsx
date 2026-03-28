import { LenisProvider } from "@/lib/lenis";
import type { Metadata } from "next";
import "./globals.css";

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Zila Homes | Modern Real Estate Solutions",
  description: "Find your dream home with Zila Homes. Production-ready real estate platform.",
};

import AgeVerification from "@/components/shared/AgeVerification";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    // className={`${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black selection:bg-zinc-100">
        <LenisProvider>
          <AgeVerification />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
