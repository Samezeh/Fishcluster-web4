import localFont from "next/font/local";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});



export const metadata: Metadata = {
  title: "Fishcluster - The AI and Robotics Operating System for fish pond’s",
  description:
    "Fishcluster helps operators monitor and manage fish ponds remotely with clarity and confidence.",
     icons: {
    icon: "/logoIcon.png",
    apple: "/apple-icon.png",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
