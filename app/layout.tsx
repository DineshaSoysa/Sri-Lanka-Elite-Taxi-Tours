import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://srilankaelitetaxi.com"),

  title: {
    default: "Sri Lanka Elite Taxi & Tours | Private Drivers & Airport Transfers",
    template: "%s | Sri Lanka Elite Taxi & Tours",
  },

  description:
    "Explore Sri Lanka with Sri Lanka Elite Taxi & Tours. Book reliable private drivers, airport transfers, wildlife safaris and private tours across Sri Lanka.",

  applicationName: "Sri Lanka Elite Taxi & Tours",

  openGraph: {
    title: "Sri Lanka Elite Taxi & Tours",
    description:
      "Private drivers, airport transfers and unforgettable Sri Lanka tours.",
    url: "https://srilankaelitetaxi.com",
    siteName: "Sri Lanka Elite Taxi & Tours",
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
       <body>

  <Navbar />

  <div className="pt-16">
    {children}
  </div>

  <Footer />

</body>
    </html>
  );
}
