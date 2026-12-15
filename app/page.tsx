import Effects from "./effects";
import Signup from "./signup";

export default function Home() {
  return (
    <>

<div className="w"><nav><b>Shagun Lifafa</b><a href="https://www.thevibecoder.co.in/lifafa/DEM0WED01">Demo</a></nav>
<header className="hero"><span className="eyebrow rise" style={{"--i":0} as React.CSSProperties}>Shagun wishlist · UPI direct</span>
<h1 className="rise" style={{"--i":1} as React.CSSProperties}>Let guests give toward what you <em>actually</em> want.</h1>
<p className="lead rise" style={{"--i":2} as React.CSSProperties}>A shagun wishlist for weddings and housewarmings. Guests pay by UPI straight to you, and you keep one register of every envelope.</p>
<div className="btns rise" style={{"--i":3} as React.CSSProperties}><a className="btn p" data-petals href="https://www.thevibecoder.co.in/lifafa/DEM0WED01">Try a demo wishlist</a><a className="btn s" href="#join">Join the waitlist</a></div>
<div className="mock rise" style={{"--i":4} as React.CSSProperties}><div className="env" role="img" aria-label="Sample invite: Aisha and Kabir's wedding wishlist with three goals"><div className="flap"></div>
<div className="inv-head"><div className="inv-mono" aria-hidden="true">A</div><div className="inv-kind">Wedding · 13 February 2027</div><div className="inv-names">Aisha <i>&amp;</i> Kabir</div><p className="inv-note">Instead of gifts, we are saving for these. Your shagun goes straight to us.</p></div>
<div className="inv-goal"><div>Honeymoon in Europe<span>8%</span></div><div className="bar"><i data-w="8"></i></div></div>
<div className="inv-goal"><div>First home down payment<span>23%</span></div><div className="bar"><i data-w="23"></i></div></div>
<div className="inv-goal"><div>The living room sofa<span style={{color:"var(--ok)"}}>&#10003; Funded</span></div><div className="bar done"><i data-w="100"></i></div></div>
<a className="btn p inv-cta" href="https://www.thevibecoder.co.in/lifafa/DEM0WED01">Give shagun</a></div></div></header></div>
<hr className="rule" />
<section><div className="w"><h2>How it works</h2><div className="steps">
<div className="card fu"><div className="num">1</div><h3>You list your goals</h3><p>Honeymoon, a first home, a sofa. Add what you are saving for and share one link.</p></div>
<div className="card fu"><div className="num">2</div><h3>Guests pay by UPI</h3><p>They pick a goal, pay in their own UPI app, and leave their name with a note.</p></div>
<div className="card fu"><div className="num">3</div><h3>You confirm in the register</h3><p>Check the shagun landed, tick it off, and watch each goal fill up.</p></div></div></div></section>
<hr className="rule" />
<section><div className="w"><h2>Goals your guests can see</h2><div className="goals">
<div className="card goal fu"><h3>Honeymoon in Europe</h3><div className="bar"><i data-w="8"></i></div><small>8% funded</small></div>
<div className="card goal fu"><h3>First home down payment</h3><div className="bar"><i data-w="23"></i></div><small>23% funded</small></div>
<div className="card goal fu"><h3>The living room sofa</h3><div className="bar done"><i data-w="100"></i></div><small className="ok">&#10003; Fully funded</small></div></div></div></section>
<div className="w"><div className="trust fu"><h2>Your money never touches us</h2><p>Shagun goes from your guest's UPI app to your UPI ID. Shagun Lifafa never holds, moves or pools money. It only keeps the list and the register.</p></div></div>
<section><div className="w"><h2>Questions</h2><div className="faq">
<details><summary>What do you store?</summary><p>For the couple: your name, event and goals. For a guest: their name and the amount, only when they claim a gift. No UPI PINs, no bank details.</p></details>
<details><summary>Do guests need an account?</summary><p>No. They open your link, choose a goal and pay in their UPI app.</p></details>
<details><summary>Who holds the money?</summary><p>Nobody but you. It goes straight to your UPI ID.</p></details>
<details><summary>Is it free?</summary><p>Yes, there is no charge to list goals or give shagun.</p></details></div></div></section>
<hr className="rule" />
<section className="cta" id="join"><div className="w"><h2>Start your <em>lifafa</em></h2><p>The Android app for couples is on its way to Google Play. Join the waitlist and we will email you the day it opens, or try the demo now.</p><Signup source="cta" button="Join the waitlist" done="You're on the waitlist. We will email you when Shagun Lifafa opens on Google Play." hint="One email when the app opens. No spam." btnClass="btn p" /><p className="demo-link"><a data-petals href="https://www.thevibecoder.co.in/lifafa/DEM0WED01">Or try a demo wishlist &rarr;</a></p></div></section>
<footer><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a><p>Shagun Lifafa is made by The Vibe Coder.</p></footer>

      <Effects />
    </>
  );
}
