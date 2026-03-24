import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = "https://dashboard-ten-phi-72.vercel.app";
const siteName = "Parent Portal Dashboard";
const siteDescription =
  "Track student details, academic performance, and fee status from one parent portal dashboard.";
const previewImagePath = "/assets/Parent%20Panel%20Dashboard.png";
const previewImageUrl = `${siteUrl}${previewImagePath}`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "parent portal",
    "student dashboard",
    "academic performance",
    "fee status",
    "school dashboard",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: siteName,
    description: siteDescription,
    images: [
      {
        url: previewImageUrl,
        width: 1920,
        height: 1080,
        type: "image/png",
        alt: "Parent portal dashboard preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [previewImageUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#02066F",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
