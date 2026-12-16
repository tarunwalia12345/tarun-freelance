import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tarun-freelance.vercel.app"),
  title: { default: "Tarun Walia | Websites for Local Businesses", template: "%s | Tarun Walia" },
  description: "Independent website development for local businesses. Explore website concepts and plan a site with Tarun Walia.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    title: "Tarun Walia | Websites for Local Businesses",
    description: "Small-business websites, redesigns, and useful integrations by an independent developer.",
    images: ["/portfolio/harbor-and-pine-laptop.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip" href="#main">Skip to content</a>{children}</body></html>;
}
