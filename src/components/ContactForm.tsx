import { useState, type FormEvent } from "react";
import { contactTopics, site } from "../data/site";
import Button from "./Button";
import Dropdown from "./Dropdown";
import Icon from "./Icon";
import SuccessPopup from "./SuccessPopup";

const SUCCESS_MESSAGE = "Thanks for sending us a message, we'll be in touch soon";

/** Contact form. The message is emailed to the society by the server function in api/contact.ts. */
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState("");
  const [missingTopic, setMissingTopic] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!topic) {
      setMissingTopic(true);
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Contact request failed (${response.status})`);
      form.reset();
      setTopic("");
      setStatus("idle");
      setSent(true);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <form className="form" onSubmit={submit}>
        <div className="field-row">
          <label>
            Your name
            <input name="name" required maxLength={100} placeholder="Enter your name" />
          </label>
          <label>
            Email address
            <input name="email" required type="email" maxLength={200} placeholder="you@gmail.com" />
          </label>
        </div>
        <div className="field">
          <span className="field-label" id="topic-label">How can we help?</span>
          <Dropdown
            name="topic"
            options={contactTopics}
            placeholder="Select a topic"
            value={topic}
            invalid={missingTopic}
            onChange={(v) => {
              setTopic(v);
              setMissingTopic(false);
            }}
          />
          {missingTopic && <span className="field-error">Please choose a topic.</span>}
        </div>
        <label>
          Message
          <textarea name="message" required rows={5} maxLength={5000} placeholder="Input your full message" />
        </label>
        {/* Hidden from people; spam robots fill it in and the server then ignores the message. */}
        <div className="hp-field" aria-hidden="true">
          <label>
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <Button type="submit">
          {status === "sending" ? "Sending…" : "Send message"} <Icon name="arrow" size={18} />
        </Button>
        {status === "error" && (
          <p className="form-error" role="alert">
            Sorry, your message could not be sent. Please try again, or email us at {site.email}.
          </p>
        )}
      </form>
      {sent && <SuccessPopup message={SUCCESS_MESSAGE} onClose={() => setSent(false)} />}
    </>
  );
}
