import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "material-symbols";
import SiteHeader from "./ui/header-site";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const globalTitle = "Chad Bennett - Web Developer & User Experience Designer";
const desc =
  "Portfolio of Chad Bennett, a web developer and user experience designer focused on turning complex business requirements into intuitive digital experiences.";
const baseUrl = "https://www.chadbennett.dev/";

export const metadata: Metadata = {
  title: {
    template: "Chad Bennett - %s",
    default: "Chad Bennett - Web Developer & UX Designer",
  },
  description: desc,
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: globalTitle,
    description: desc,
    url: "/",
    siteName: "Chad Bennett",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Chad Bennett - Web Developer and User Experience Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: globalTitle,
    description: desc,
    images: ["/opengraph-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#44563f",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: globalTitle,
  description: desc,
  url: baseUrl,
  mainEntity: {
    "@type": "Person",
    name: "Chad Bennett",
    jobTitle: "Web Developer and User Experience Designer",
    url: baseUrl,
    sameAs: [
      "https://github.com/bennettcab",
      "https://www.linkedin.com/in/chad-bennett-a22367b0/",
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interSans.variable} h-full antialiased`}>
      <body className="px-4">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="justify-center md:flex md:gap-12 lg:gap-24">
          <SiteHeader />
          <main className="my-10 max-w-2xl grow">{children}</main>
        </div>
      </body>
    </html>
  );
}
