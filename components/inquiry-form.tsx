"use client";

import { Check, CircleCheck } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { budgets, goals, packages, projects, services, serviceTitle, timelines } from "@/lib/portfolio";
import { useInquirySelection, type InquirySelection } from "./portfolio-controls";

const stages = ["Project", "Contact", "Review"];
const blank = { service: "", goal: "", budget: "", timeline: "", description: "", name: "", email: "", business: "", website: "", engagement: "", inspiration: "" };

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: readonly (string | { id: string; title: string })[] }) {
  return <label>{label}<select required value={value} onChange={(event) => onChange(event.target.value)}>
    <option value="" disabled>Choose an option</option>
    {options.map((item) => typeof item === "string" ? <option key={item}>{item}</option> : <option key={item.id} value={item.id}>{item.title}</option>)}
  </select></label>;
}

export function InquiryForm() {
  const [stage, setStage] = useState(0);
  const [details, setDetails] = useState(blank);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState("");
  const requestId = useRef("");
  const companyFax = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);
  const inFlight = useRef(false);
  const selectedPackage = packages.find(({ id }) => id === details.engagement);
  const selectedProject = projects.find(({ slug }) => slug === details.inspiration);

  const applySelection = useCallback((selection: InquirySelection) => {
    if (inFlight.current || !(selection.service || selection.engagement || selection.inspiration)) return;
    setDetails((previous) => ({
      ...previous,
      service: services.some(({ id }) => id === selection.service) ? selection.service! : previous.service,
      engagement: packages.some(({ id }) => id === selection.engagement) ? selection.engagement! : "",
      inspiration: projects.some(({ slug }) => slug === selection.inspiration) ? selection.inspiration! : "",
    }));
    requestId.current = "";
    setReference("");
    setStage(0);
    setError("");
  }, []);
  useInquirySelection(applySelection);

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    heading.current?.focus();
  }, [stage, reference]);

  const update = (field: keyof typeof blank, value: string) => {
    requestId.current = "";
    setDetails((previous) => ({
      ...previous, [field]: value,
      ...(field === "service" && selectedPackage?.service !== value ? { engagement: "" } : {}),
    }));
  };

  const changeStage = (next: number) => {
    shouldFocus.current = true;
    setError("");
    setStage(next);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    if (stage < 2) {
      const controls = event.currentTarget.querySelectorAll(`[data-stage="${stage}"] :is(input, select, textarea)`);
      for (const control of controls) {
        if (!(control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement)) continue;
        control.setCustomValidity(control.required && !control.value.trim() ? "Please fill out this field." :
          control instanceof HTMLTextAreaElement && control.value.trim().length < 20 ? "Please enter at least 20 characters." : "");
        if (!control.reportValidity()) return;
      }
      if (stage === 1 && details.website) {
        const websiteInput = event.currentTarget.querySelector<HTMLInputElement>("#website");
        if (!/^https?:\/\//i.test(details.website) && websiteInput) {
          websiteInput.setCustomValidity("Enter a website address starting with https:// or http://.");
          websiteInput.reportValidity();
          return;
        }
      }
      changeStage(stage + 1);
      return;
    }

    inFlight.current = true;
    setPending(true);
    setError("");
    requestId.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: details.name,
          email: details.email,
          business: details.business,
          budget: details.budget,
          website: companyFax.current?.value ?? "",
          message: [
            details.description,
            `Service: ${serviceTitle(details.service)}`,
            `Goal: ${details.goal}`,
            `Timeline: ${details.timeline}`,
            details.website && `Website: ${details.website}`,
            selectedPackage && `Package: ${selectedPackage.name}`,
            selectedProject && `Project inspiration: ${selectedProject.name}`,
          ].filter(Boolean).join("\n"),
        }),
      });
      const result = await response.json() as { message?: string; reference?: string };
      if (!response.ok || !result.reference) throw new Error(result.message ?? "Your inquiry could not be saved.");
      shouldFocus.current = true;
      setReference(result.reference);
      setDetails(blank);
      requestId.current = "";
    } catch (cause) {
      setError(cause instanceof Error && /^(Check |The inquiry |Your inquiry |Your enquiry |Online enquiries |Unable to )/.test(cause.message) ? cause.message : "Your inquiry could not be saved. Your details are still here. Please try again.");
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  };

  if (reference) return <div className="inquiry-form success-panel">
    <CircleCheck size={38} aria-hidden="true" /><h3 ref={heading} tabIndex={-1}>Your inquiry has been saved.</h3>
    <p>Tarun can review your project details and reply by email. Your reference is <strong>{reference}</strong>.</p>
    <button type="button" className="button button-outline" onClick={() => { setReference(""); changeStage(0); }}>Start another inquiry</button>
  </div>;

  return <form className="inquiry-form" onSubmit={submit} noValidate>
    <ol className="form-steps" aria-label="Inquiry progress">{stages.map((name, index) => <li key={name} aria-current={index === stage ? "step" : undefined} className={index < stage ? "step-done" : ""}>
      <span aria-hidden="true">{index < stage ? <Check size={13} /> : index + 1}</span>{name}
    </li>)}</ol>
    <h3 ref={heading} tabIndex={-1}>{["What are you looking for?", "How can I reach you?", "Review your inquiry"][stage]}</h3>
    {(selectedPackage || selectedProject) && <div className="form-context"><p>{selectedPackage ? `${selectedPackage.name} package` : `Inspired by ${selectedProject?.name}`}</p><button type="button" disabled={pending} onClick={() => { requestId.current = ""; setDetails((previous) => ({ ...previous, engagement: "", inspiration: "" })); }}>Remove</button></div>}
    <div data-stage="0" hidden={stage !== 0}>
      <div className="fields">
        <Select label="Service" value={details.service} onChange={(value) => update("service", value)} options={[...services, { id: "unsure", title: "Help me choose" }]} />
        <Select label="Main goal" value={details.goal} onChange={(value) => update("goal", value)} options={goals} />
        <Select label="Estimated budget (USD)" value={details.budget} onChange={(value) => update("budget", value)} options={budgets} />
        <Select label="Ideal timeline" value={details.timeline} onChange={(value) => update("timeline", value)} options={timelines} />
      </div>
      <label className="textarea-label">Project details<textarea required aria-describedby="description-hint" minLength={20} maxLength={2000} rows={4} value={details.description} onChange={(event) => update("description", event.target.value)} placeholder="What does your business do? Which pages or features do you need?" /></label><p id="description-hint" className="form-hint">At least 20 characters. Please leave out passwords and sensitive customer information.</p>
    </div>
    <div data-stage="1" hidden={stage !== 1}>
      <div className="fields">
        <label>Full name<input required autoComplete="name" maxLength={100} value={details.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label>Email<input required type="email" autoComplete="email" maxLength={254} value={details.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label>Business name<input required autoComplete="organization" maxLength={150} value={details.business} onChange={(event) => update("business", event.target.value)} /></label>
        <label>Current website <span className="optional">(optional)</span><input id="website" type="url" autoComplete="url" maxLength={500} value={details.website} onChange={(event) => update("website", event.target.value)} placeholder="https://example.com" /></label>
      </div>
    </div>
    {stage === 2 && <>
      <dl className="review-grid">
        {[
          ["Service", serviceTitle(details.service)], ["Main goal", details.goal], ["Budget", details.budget], ["Timeline", details.timeline],
          ["Name", details.name], ["Email", details.email], ["Business", details.business], ...(details.website ? [["Website", details.website]] : []),
        ].map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
        <div className="review-description"><dt>Project details</dt><dd>{details.description}</dd></div>
      </dl>
      <p className="form-hint">Your details will be saved for Tarun to review. See the <a href="/privacy" target="_blank" rel="noreferrer">privacy notice (opens in a new tab)</a>.</p>
    </>}
    <div className="trap" aria-hidden="true"><label>Company fax<input ref={companyFax} tabIndex={-1} autoComplete="off" /></label></div>
    {error && <p role="alert" className="form-error">{error}</p>}
    <div className="form-actions">{stage > 0 && <button type="button" className="button button-outline" disabled={pending} onClick={() => changeStage(stage - 1)}>Back</button>}
      <button type="submit" className="button button-primary" disabled={pending}>{pending ? "Saving…" : ["Continue to contact", "Review inquiry", "Save inquiry"][stage]}</button>
    </div>
  </form>;
}
