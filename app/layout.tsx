import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Tarun Walia | Freelance Web Developer",
  description: "Freelance website development for independent businesses. Explore four live demos and tell Tarun about your project.",
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
