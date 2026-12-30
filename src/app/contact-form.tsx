"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "./actions";
import { initialFormState } from "@/lib/form-state";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialFormState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="contact-form">
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          minLength={2}
          maxLength={80}
          required
          aria-invalid={Boolean(state.fieldErrors?.name)}
          aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
        />
        {state.fieldErrors?.name && (
          <p className="field-error" id="name-error">
            {state.fieldErrors.name}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          maxLength={254}
          required
          aria-invalid={Boolean(state.fieldErrors?.email)}
          aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
        />
        {state.fieldErrors?.email && (
          <p className="field-error" id="email-error">
            {state.fieldErrors.email}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="Write your message..."
          rows={5}
          minLength={10}
          maxLength={2000}
          required
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={
            state.fieldErrors?.message ? "message-error" : undefined
          }
        />
        {state.fieldErrors?.message && (
          <p className="field-error" id="message-error">
            {state.fieldErrors.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Send message"}
      </button>

      {state.message && (
        <p
          className={state.status === "success" ? "form-success" : "form-error"}
          role="status"
          aria-live="polite"
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
