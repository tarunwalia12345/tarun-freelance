import type { Metadata } from "next";
import { Footer, Header } from "@/components/site-frame";

export const metadata: Metadata = { title: "Privacy notice" };

export default function Privacy() {
  return <><Header /><main className="shell content-page" id="main">
    <p className="eyebrow">Project inquiries</p><h1>Privacy notice</h1>
    <h2>What the form collects</h2><p>The form collects your name, email address, business name, optional website, and the project details you provide. Share only the information needed to discuss your website.</p>
    <h2>How your details are used</h2><p>Tarun uses inquiry details to understand your request, discuss the project, and prepare a scope or quote. Inquiries are stored in Supabase. Resend delivers the inquiry to Tarun by email.</p>
    <h2>Updating or removing an inquiry</h2><p>Use the <a href="/#inquiry">inquiry form</a> to request a correction or deletion. Include the reference shown after submission if you have it.</p>
  </main><Footer /></>;
}
