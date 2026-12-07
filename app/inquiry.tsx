"use client";

import { useState, type FormEvent } from "react";

export default function Inquiry({configured}: {configured: boolean}) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !configured) return;
    const form = event.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus(result.message || "Unable to send. Please try again.");
        return;
      }
      form.reset();
      setStatus("Your enquiry has been received. Thank you.");
    } catch {
      setStatus("Unable to confirm receipt. Your details are still in the form.");
    } finally {
      setSending(false);
    }
  }
  return <form onSubmit={submit}>
    <fieldset disabled={!configured || sending}>
      <label>Name<input name="name" required maxLength={100} autoComplete="name"/></label>
      <label>Email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
      <label>Business name<input name="business" maxLength={150} autoComplete="organization"/></label>
      <label>Budget<select name="budget"><option value="">Select a range</option><option>Under $500</option><option>$500–$1,499</option><option>$1,500–$2,999</option><option>$3,000+</option><option>Still deciding</option></select></label>
      <label className="wide">Project details<textarea name="message" required minLength={10} maxLength={3000} rows={4} placeholder="What do you need, and when would you like to launch?"/></label>
      <button className="button wide" type="submit">{sending ? "Sending…" : "Send enquiry"}</button>
    </fieldset>
    <p className="form-status" role="status">{configured ? status : "Online enquiries are unavailable until the contact backend is configured."}</p>
  </form>;
}
