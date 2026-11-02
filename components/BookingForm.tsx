"use client";

import { useState } from "react";
import { BRANCHES, SERVICES, TIME_SLOTS } from "@/lib/data";
import PhImg from "./PhImg";

const LAST_STEP = 3;

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [ref, setRef] = useState("");

  const next = () => {
    if (done) return;
    if (step < LAST_STEP) {
      setStep(step + 1);
      return;
    }
    setRef(`PM-${Math.floor(10000 + Math.random() * 89999)}`);
    setDone(true);
  };
  const back = () => {
    if (step && !done) setStep(step - 1);
  };

  return (
    <div className="bform">
      <PhImg
        className="catph"
        style={{ "--ar": "1" } as React.CSSProperties}
        src="https://freepngimg.com/thumb/cat/37407-8-cat-hd.png"
        alt="A cat"
        caption="Cat photo"
      />
      <form id="bf" onSubmit={(e) => e.preventDefault()}>
        <div className="prog">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={i <= step ? "on" : undefined}></i>
          ))}
        </div>

        <div className={`step${step === 0 ? " on" : ""}`}>
          <h3>1 · Branch</h3>
          <label htmlFor="fb">Choose a branch</label>
          <select id="fb">
            {BRANCHES.map((b) => (
              <option key={b.name}>{b.name}</option>
            ))}
          </select>
        </div>

        <div className={`step${step === 1 ? " on" : ""}`}>
          <h3>2 · Service</h3>
          <label htmlFor="fs">Choose a service</label>
          <select id="fs">
            {SERVICES.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </div>

        <div className={`step${step === 2 ? " on" : ""}`}>
          <h3>3 · Your pet</h3>
          <label htmlFor="fn">Pet name</label>
          <input id="fn" placeholder="e.g. Mochi" />
          <label htmlFor="fp">Species</label>
          <select id="fp">
            <option>Dog</option>
            <option>Cat</option>
          </select>
          <label htmlFor="fh">Special handling notes</label>
          <textarea id="fh" rows={2}></textarea>
        </div>

        <div className={`step${step === 3 ? " on" : ""}`}>
          <h3>4 · Date &amp; time</h3>
          <label htmlFor="fd">Preferred date</label>
          <input id="fd" type="date" />
          <label htmlFor="ft">Open slot</label>
          <select id="ft">
            {TIME_SLOTS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="row">
          <button type="button" className="btn ghost" id="bk" style={{ visibility: step ? "visible" : "hidden" }} onClick={back}>
            Back
          </button>
          <button type="button" className="btn" id="nx" disabled={done} onClick={next}>
            {step === LAST_STEP ? "Submit request" : "Next"}
          </button>
        </div>

        <div className="ok" id="res" hidden={!done}>
          {done && `Request received! Reference ${ref}. Status: Pending. We’ll confirm soon.`}
        </div>
        <p className="note">Demo only: nothing is saved or sent.</p>
      </form>
    </div>
  );
}
