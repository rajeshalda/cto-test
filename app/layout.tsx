import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloud Engineer Portfolio | AWS, Azure, GCP Expert",
  description: "Professional cloud engineer portfolio showcasing expertise in AWS, Azure, GCP, Kubernetes, DevOps, CI/CD, and Infrastructure as Code. Building scalable cloud solutions.",
  keywords: ["cloud engineer", "AWS", "Azure", "GCP", "Kubernetes", "DevOps", "CI/CD", "Infrastructure as Code", "Terraform"],
  authors: [{ name: "Cloud Engineer" }],
  openGraph: {
    title: "Cloud Engineer Portfolio",
    description: "Building scalable cloud infrastructure and DevOps solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
