"use client";
import { useEffect, useState } from "react";
import { MONTHS, monthLabel } from "./months";

// Lifafa Invites waitlist. Posts to /api/waitlist with the page's UTM tags.
// Without JS the form posts and the route redirects back with ?joined=.
export default function Waitlist() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [utm, setUtm] = useState<Record<string, string>>({});
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const j = q.get("joined");
    if (j === "1") setState("ok");
    if (j === "0") setState("err");
    const u: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = q.get(k);
      if (v) u[k] = v.slice(0, 60);
    }
    setUtm(u);
  }, []);
  if (state === "ok")
    return <p className="signup-msg" role="status">You&rsquo;re on the waitlist. We&rsquo;ll get in touch before your wedding month.</p>;
  return (
    <form
      className="wl"
      method="post"
      action="/api/waitlist"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget).entries());
        setState("busy");
        const r = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(f),
        }).catch(() => null);
        setState(r?.ok ? "ok" : "err");
      }}
    >
      {Object.entries(utm).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Your name<input name="name" required maxLength={80} autoComplete="name" /></label>
      <label>Email or WhatsApp number<input name="contact" required maxLength={254} placeholder="you@gmail.com or 98xxxxxxxx" autoComplete="email" /></label>
      <label>Wedding month<select name="month" required defaultValue="">
        <option value="" disabled>Choose a month</option>
        {MONTHS.map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}
        <option value="later">Later</option>
        <option value="unknown">Not fixed yet</option>
      </select></label>
      <label>Number of guests<input name="guests" type="number" inputMode="numeric" required min={1} max={10000} placeholder="e.g. 250" /></label>
      <fieldset><legend>Would you pay &#8377;499 now for unlimited guests?</legend>
        <label className="r"><input type="radio" name="pay" value="yes" required /> Yes</label>
        <label className="r"><input type="radio" name="pay" value="maybe" /> Maybe</label>
        <label className="r"><input type="radio" name="pay" value="no" /> No</label>
      </fieldset>
      <button className="btn p" type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Join the waitlist"}</button>
      <small className="signup-hint" role={state === "err" ? "alert" : undefined}>
        {state === "err" ? "That didn't go through. Check your email or number and try again." : "We only contact you about Lifafa Invites. No spam, no payment today."}
      </small>
    </form>
  );
}
