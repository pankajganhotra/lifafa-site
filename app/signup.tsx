"use client";
import { useEffect, useRef, useState } from "react";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const Warn = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 4.5v4M8 11v.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
);

// Email capture that posts to /api/signup. Without JS the form posts and the route redirects back with ?joined=.
export default function Signup({ source, button, done, hint, btnClass = "btn" }: { source: string; button: string; done: string; hint: string; btnClass?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const j = new URLSearchParams(window.location.search).get("joined");
    if (j === "1") setState("ok");
    if (j === "0") { setState("err"); setMsg("That didn't go through. Check the email and try again."); }
  }, []);
  if (state === "ok")
    return (
      <div className="signup-ok" role="status">
        <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" /><path d="M14 25l7 7 13-15" /></svg>
        <p>{done}</p>
      </div>
    );
  const bad = state === "err";
  return (
    <form
      className="signup"
      method="post"
      action="/api/signup"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const email = String(f.get("email") ?? "").trim();
        if (!email) { setState("err"); setMsg("Enter your email so we can tell you when the app opens."); input.current?.focus(); return; }
        if (!EMAIL.test(email)) { setState("err"); setMsg("That email looks incomplete. It should look like name@gmail.com."); input.current?.focus(); return; }
        setState("busy");
        const r = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, website: f.get("website"), source }),
        }).catch(() => null);
        if (r?.ok) setState("ok");
        else { setState("err"); setMsg("That didn't go through. Check the email and try again."); }
      }}
    >
      <input type="hidden" name="source" value={source} />
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="sr" htmlFor={`email-${source}`}>Email</label>
      <input ref={input} id={`email-${source}`} type="email" name="email" required maxLength={254} placeholder="you@gmail.com" autoComplete="email" aria-invalid={bad} onChange={() => { if (state === "err") setState("idle"); }} aria-describedby={`hint-${source}`} />
      <button className={btnClass} type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending…" : button}</button>
      <small id={`hint-${source}`} className={"signup-hint" + (bad ? " bad" : "")} role={bad ? "alert" : undefined}>{bad ? <><Warn />{msg}</> : hint}</small>
    </form>
  );
}
