"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label htmlFor="cn">Name</label>
      <input id="cn" />
      <label htmlFor="ce">Email</label>
      <input id="ce" type="email" />
      <label htmlFor="cm">Message</label>
      <textarea id="cm" rows={4}></textarea>
      <div className="row">
        <span></span>
        <button className="btn">Send inquiry</button>
      </div>
      <div className="ok" hidden={!sent}>
        Thanks! This is a demo form, so nothing was sent.
      </div>
    </form>
  );
}
