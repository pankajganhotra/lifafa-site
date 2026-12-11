import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy policy | Shagun Lifafa" };

export default function Page() {
  return (
    <main className="doc">
      <Link href="/">&larr; Shagun Lifafa</Link>
      <h1>Privacy policy</h1>
      <p>Shagun Lifafa is made by The Vibe Coder. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
      <h2>What is stored</h2>
      <p>Couples: name, event details and goals. Guests: name and amount, only when they claim a gift. No UPI PIN, bank or card details are ever collected.</p>
      <h2>Money</h2>
      <p>Payments go from the guest&apos;s UPI app straight to the couple. The app never holds money.</p>
      <h2>This website</h2>
      <p>This site uses no cookies or analytics. If you join the waitlist, we keep the email you enter and the date, only to tell you when the app opens on Google Play. It is stored in Google Firebase, never sold or shared. To have it deleted, email us from that address.</p>
    </main>
  );
}
