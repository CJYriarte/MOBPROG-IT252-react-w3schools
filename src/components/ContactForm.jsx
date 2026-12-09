import { useRef, useState } from "react";
import Field from "./Field";
import { profile } from "../data/profile";

const reasons = [
  { value: "hello", label: "Just saying hi" },
  { value: "internship", label: "Internship / OJT" },
  { value: "collab", label: "Collab or project" },
  { value: "book", label: "A book rec" },
];

const roles = [
  { value: "classmate", label: "Classmate" },
  { value: "recruiter", label: "Recruiter" },
  { value: "creative", label: "Fellow creative" },
];

const initialForm = { name: "", email: "", reason: "hello", role: "classmate", bookRec: false, message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const nameRef = useRef(null);

  // One handler for every field type: text, select, radio, checkbox, textarea.
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  // There's no server behind this site, so Send opens the visitor's email app, pre-filled.
  const handleSubmit = (event) => {
    event.preventDefault();
    const reason = reasons.find((r) => r.value === form.reason)?.label ?? "Hello";
    const role = roles.find((r) => r.value === form.role)?.label ?? "";
    const subject = `[Portfolio] ${reason}: ${form.name}`;
    const body = `${form.message}\n\n— ${form.name} (${role})\n${form.email}${form.bookRec ? "\nP.S. I have a book rec for you." : ""}`;

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setSent(false);
    nameRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <Field
        ref={nameRef}
        label="Your name"
        id="name"
        name="name"
        type="text"
        placeholder="Who's writing?"
        value={form.name}
        onChange={handleChange}
        required
      />
      <Field
        label="Your email"
        id="email"
        name="email"
        type="email"
        placeholder="you@email.com"
        value={form.email}
        onChange={handleChange}
        required
      />

      <div>
        <label htmlFor="reason">What's this about?</label>
        <select id="reason" name="reason" value={form.reason} onChange={handleChange}>
          {reasons.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend>I'm writing as a</legend>
        <div className="choices">
          {roles.map((r) => (
            <label className="choice" key={r.value}>
              <input type="radio" name="role" value={r.value} checked={form.role === r.value} onChange={handleChange} />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Say something good."
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>

      <label className="choice">
        <input type="checkbox" name="bookRec" checked={form.bookRec} onChange={handleChange} />I come bearing a book rec
      </label>

      <div className="form-actions">
        <button className="btn solid" type="submit">
          Send it
        </button>
        <button className="btn" type="button" onClick={handleReset}>
          Clear
        </button>
      </div>

      <p className="form-note" role="status">
        {sent
          ? "Opening your email app. If nothing happened, write to me at the address on the card above."
          : "No server behind this: Send opens your email app with everything filled in."}
      </p>
    </form>
  );
}
