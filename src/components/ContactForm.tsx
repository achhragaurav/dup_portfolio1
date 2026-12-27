"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { services, numberLabel } from "@/data/services";
import { Review } from "./InquiryModal";

const steps = ["Services", "Scope", "Details", "Review"];
const titles = ["What do you need?", "What are you planning?", "How can I reach you?", "Review your brief"];

export function ContactForm() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [form, setForm] = useState({ details: "", timing: "", budget: "", name: "", email: "" });
  const heading = useRef<HTMLHeadingElement>(null);
  const [error, setError] = useState("");
  function go(to: number) {
    setError("");
    setStep(to);
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: false }));
  }
  function field(key: keyof typeof form) {
    return {
      value: form[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [key]: event.target.value });
        setError("");
      },
    };
  }
  const draft = {
    subject: selected.join(", ") + " — " + form.name,
    body: ["Hello,", "", form.details, "", "Services: " + selected.join(", "),
      "Timing: " + (form.timing || "Flexible"), "Budget: " + (form.budget || "To discuss"),
      "", form.name, form.email].join("\n"),
  };
  return <div className="brief">
    <div className="step-list">
      {steps.map((name,i) => <button key={name} disabled={i > step} onClick={() => go(i)}
        aria-current={step === i ? "step" : undefined}><span className="mono">{numberLabel(i+1)}</span> {name}</button>)}
      <span style={{ transform: `scaleX(${(step+1)/4})` }} />
    </div>
    <h2 ref={heading} tabIndex={-1}>{titles[step]}</h2>
    {step === 3 ? <Review draft={draft} onEdit={() => go(2)} /> :
      <form onSubmit={event => {
        event.preventDefault();
        if (!step && !selected.length) return setError("Choose at least one service.");
        if (step === 1 && !form.details.trim()) return setError("Describe your project.");
        if (step === 2 && !form.name.trim()) return setError("Enter your name.");
        go(step+1);
      }}>
        <div className="step-content" key={step}>
          {step === 0 && <>
            <p>Choose as many as you need.</p>
            <div className="choices">{services.map(({ name, deliverables }) => {
              const checked = selected.includes(name);
              return <button type="button" key={name} aria-pressed={checked} onClick={() => {
                setSelected(checked ? selected.filter(s => s !== name) : [...selected,name]);
                setError("");
              }}>
                <span>{checked && <Check size={15} />}</span>
                <div><strong>{name}</strong><p>{deliverables.slice(0,2).join(" and ")}</p></div>
              </button>;
            })}</div>
          </>}
          {step === 1 && <>
            <label>Project details<textarea required maxLength={900} rows={4} {...field("details")} /></label>
            <label>Ideal launch date (optional)<input maxLength={70} {...field("timing")} /></label>
            <label>Budget (optional)<input maxLength={70} {...field("budget")} /></label>
          </>}
          {step === 2 && <>
            <label>Your name<input required autoComplete="name" maxLength={80} {...field("name")} /></label>
            <label>Email address<input type="email" required autoComplete="email" maxLength={254} {...field("email")} /></label>
          </>}
        </div>
        {error && <p role="alert">{error}</p>}
        <div className="step-actions">
          {step > 0 && <button type="button" onClick={() => go(step-1)}>Back</button>}
          <span className="mono">Step {step+1} of 4</span>
          <button type="submit" className="pill dark">Continue <ArrowRight /></button>
        </div>
      </form>}
  </div>;
}
