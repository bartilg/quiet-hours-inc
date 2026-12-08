import { CardStudio } from "@/components/CardStudio";
import { PHONE, ROSTER } from "@/lib/roster";

const NUISANCES = [
  { code: "01", name: "The 2 AM Subwoofer", note: "Your fillings vibrate. Your dog has filed for emotional support." },
  { code: "02", name: "The Dawn Leaf Blower", note: "6:04 AM. Saturday. One leaf. Forty-five minutes." },
  { code: "03", name: "The Garage Drummer", note: "Has been learning \u201cIn the Air Tonight\u201d since 2019. Still can\u2019t do the fill." },
  { code: "04", name: "The Upstairs Stomper", note: "Walks exclusively on heels. Possibly a Clydesdale. Unconfirmed." },
  { code: "05", name: "The Karaoke Enthusiast", note: "Knows every word to \u201cMr. Brightside\u201d. Uses all of them. Nightly." },
  { code: "06", name: "The Dog That Barks at Wind", note: "Not the dog\u2019s fault. We have a very nice farm for the owner, though." },
];

const STEPS = [
  {
    n: "I",
    title: "File a complaint",
    body: "Call the number. Say the word \u201cbass\u201d. Hang up. We already know which house.",
  },
  {
    n: "II",
    title: "We take the case",
    body: "An operative is matched to your nuisance by decibel range, genre, and how smug the leaf blower guy looked.",
  },
  {
    n: "III",
    title: "Enjoy the silence",
    body: "Depeche Mode plays softly in the distance. It is the only sound left on your street.",
  },
];

const INCLUDED = [
  "One (1) neighbor, silenced",
  "Complimentary earplugs for the waiting period",
  "Unmarked minivan, idling politely",
  "Zero (0) follow-up questions",
  "Satisfaction guaranteed or your noise back",
];

const ADD_ONS = [
  { name: "Rush job (before Friday\u2019s party)", price: "+$0 \u2014 we hate parties too" },
  { name: "Leaf blower guy", price: "Free. It\u2019s personal." },
  { name: "HOA president", price: "Call us. Use a payphone." },
  { name: "Gift card for a friend", price: "$500, nice bow" },
];

const TESTIMONIALS = [
  {
    quote: "I used to hear Wonderwall through my bedroom wall every night. Now I hear nothing. Beautiful, beautiful nothing.",
    who: "Derek",
    where: "Apt. 4B",
  },
  {
    quote: "Five stars. Would absolutely hire again, if I had any neighbors left.",
    who: "Linda",
    where: "Cul-de-sac, Ohio",
  },
  {
    quote: "Gary came over. I don\u2019t know what Gary did. The guy with the Harley moved to Portugal and sold me his lawnmower for a dollar.",
    who: "Tom",
    where: "Unit 12",
  },
];

const FAQ = [
  {
    q: "Is this legal?",
    a: "Next question.",
  },
  {
    q: "Why exactly $500?",
    a: "It\u2019s what we charge. Also it\u2019s roughly what you\u2019ve spent on noise-cancelling headphones this year, so really it pays for itself.",
  },
  {
    q: "Do you do weddings?",
    a: "Only if the DJ plays \u201cCha Cha Slide\u201d after 11 PM. Then yes, and it\u2019s free.",
  },
  {
    q: "Can I pay in exposure?",
    a: "Our operatives value discretion. Exposure is the opposite of that.",
  },
  {
    q: "Is this real?",
    a: "No. This is a joke website. Nobody is getting assassinated, there are no operatives, and the phone number is a 555 number. If your neighbors are loud: knock, talk, bring cookies, and if that fails, call your local non-emergency line.",
  },
];

export default function Home() {
  return (
    <div className="site grain">
      <Nav />
      <Hero />
      <Marquee />
      <Nuisances />
      <HowItWorks />
      <Pricing />
      <Roster />
      <Testimonials />
      <section id="cards" className="border-t border-bone/10 bg-coal/60">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading
            kicker="Operatives Only"
            title="Print your business cards"
            body="Every operative gets 500 complimentary cards. You'll need some too, for when the neighbor asks who sent you. Pick an operative or make your own, then print a sheet or download a high-res file for the print shop."
          />
          <div className="mt-14">
            <CardStudio />
          </div>
        </div>
      </section>
      <Faq />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-bone/10 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-3">
          <Reticle className="h-7 w-7 text-blood" />
          <span className="font-display text-xl uppercase tracking-wider">Quiet Hours Inc.</span>
        </a>
        <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ash md:flex">
          <a href="#how" className="hover:text-bone">Process</a>
          <a href="#pricing" className="hover:text-bone">Pricing</a>
          <a href="#roster" className="hover:text-bone">Operatives</a>
          <a href="#cards" className="hover:text-bone">Business Cards</a>
          <a href="#faq" className="hover:text-bone">FAQ</a>
        </nav>
        <a href="#pricing" className="btn-primary !px-4 !py-2">$500</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Reticle className="pointer-events-none absolute -right-40 top-1/2 h-[620px] w-[620px] -translate-y-1/2 text-blood/15" />
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-28">
        <p className="label">
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-blood align-middle" />
          Now accepting contracts &middot; Est. 10:00 PM
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-6xl uppercase leading-[0.92] tracking-tight sm:text-7xl md:text-8xl">
          Loud neighbor?
          <br />
          <span className="text-blood">$500.</span> Problem solved.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone/75">
          Discreet, professional, and{" "}
          <span className="font-type text-bone">very, very quiet</span>. For one flat fee, our operatives make your noise
          complaint go away. Permanently. We bring the silencer. Your neighbor brings nothing, ever again.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#pricing" className="btn-primary">Place a contract</a>
          <a href="#cards" className="btn-ghost">Print business cards</a>
        </div>
        <dl className="mt-20 grid max-w-3xl grid-cols-3 gap-6 border-t border-bone/10 pt-8">
          {[
            ["0 dB", "Average post-visit volume"],
            ["$500", "Flat. No hidden fees."],
            ["", "Neighbors served"],
          ].map(([v, k]) => (
            <div key={k}>
              <dt className="font-display text-4xl text-bone md:text-5xl">
                {v || <span className="redacted">000</span>}
              </dt>
              <dd className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ash">{k}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Silencers included", "No noise complaints since 10 PM", "Your bass has dropped", "Shhh", "Quiet hours are enforced"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-blood/40 bg-blood py-3 text-ink">
      <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-10 whitespace-nowrap font-display text-lg uppercase tracking-wider">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t} <span aria-hidden>&#10022;</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  );
}

function SectionHeading({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="label text-blood">{kicker}</p>
      <h2 className="mt-3 font-display text-5xl uppercase leading-none md:text-6xl">{title}</h2>
      {body && <p className="mt-5 text-bone/70 leading-relaxed">{body}</p>}
    </div>
  );
}

function Nuisances() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        kicker="Targets We Specialize In"
        title="You know the one."
        body="Every street has one. Some streets have three. Our operatives are trained across the full acoustic spectrum."
      />
      <div className="mt-14 grid gap-px overflow-hidden border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-3">
        {NUISANCES.map((n) => (
          <article key={n.code} className="group bg-ink p-7 transition hover:bg-coal">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-blood">FILE #{n.code}</span>
              <Reticle className="h-5 w-5 text-bone/20 transition group-hover:text-blood" />
            </div>
            <h3 className="mt-6 font-display text-2xl uppercase tracking-wide">{n.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone/65">{n.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="border-t border-bone/10 bg-coal/60">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading kicker="The Process" title="Three steps to silence" />
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="border-t-2 border-blood pt-6">
              <span className="font-display text-6xl text-bone/15">{s.n}</span>
              <h3 className="mt-2 font-display text-2xl uppercase">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-bone/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          kicker="Pricing"
          title="One price. One problem. One less drum kit."
          body="We tried tiered pricing. Then the guy across the street started a ska band and we realized all noise is equally bad. So it's $500. For everyone. For everything."
        />
        <div className="relative border border-bone/15 bg-coal p-8 md:p-10">
          <span className="absolute -top-3 left-8 bg-blood px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
            Most popular &middot; only option
          </span>
          <p className="label">The Silence&trade;</p>
          <p className="mt-4 flex items-start font-display leading-none">
            <span className="mt-3 text-3xl text-ash">$</span>
            <span className="text-[7rem]">500</span>
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-ash">per neighbor &middot; cash &middot; small bills</p>
          <ul className="mt-8 space-y-3">
            {INCLUDED.map((item) => (
              <li key={item} className="flex gap-3 text-bone/85">
                <span className="text-blood">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={`tel:${PHONE}`}
            className="btn-primary mt-10 w-full justify-center"
          >
            Call {PHONE}
          </a>
          <div className="mt-10 border-t border-bone/10 pt-6">
            <p className="label">Add-ons</p>
            <dl className="mt-4 space-y-3 text-sm">
              {ADD_ONS.map((a) => (
                <div key={a.name} className="flex justify-between gap-6">
                  <dt className="text-bone/80">{a.name}</dt>
                  <dd className="text-right font-mono text-xs text-ash">{a.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Roster() {
  return (
    <section id="roster" className="border-t border-bone/10 bg-coal/60">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          kicker="Meet the Operatives"
          title="Personnel files"
          body="Rigorously vetted. Lightly declassified. Every operative is fluent in the international language of shhh."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ROSTER.map((op, i) => (
            <article key={op.name} className="relative border border-bone/10 bg-ink p-6">
              <div className="flex items-start justify-between">
                <div className="grid h-16 w-16 place-items-center border border-bone/15 bg-coal font-display text-3xl text-blood">
                  {op.name.replace(/[^A-Za-z ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ash">
                  Agent #{String(i + 7).padStart(3, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl uppercase">{op.name}</h3>
              <p className="font-mono text-xs uppercase tracking-widest text-blood">{op.title}</p>
              <p className="mt-4 font-type text-sm leading-relaxed text-bone/75">{op.bio}</p>
              <p className="mt-5 border-t border-dashed border-bone/15 pt-4 font-mono text-[11px] text-ash">
                SPECIALTY: <span className="text-bone/80">{op.specialty}</span>
              </p>
              <p className="mt-1 font-mono text-[11px] text-ash">
                LAST KNOWN LOCATION: <span className="redacted px-1">somewhere quiet</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading kicker="Reviews" title="Satisfied (and well-rested) clients" />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.who} className="flex flex-col justify-between border border-bone/10 p-7">
            <div>
              <p className="text-blood" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</p>
              <blockquote className="mt-4 text-lg leading-relaxed text-bone/85">&ldquo;{t.quote}&rdquo;</blockquote>
            </div>
            <figcaption className="mt-6 font-mono text-xs uppercase tracking-widest text-ash">
              {t.who} &middot; {t.where}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <SectionHeading kicker="FAQ" title="Questions we tolerate" />
      <div className="mt-12 divide-y divide-bone/10 border-y border-bone/10">
        {FAQ.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-display text-xl uppercase tracking-wide">
              {f.q}
              <span className="font-mono text-blood transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-bone/70">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-bone/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Reticle className="h-6 w-6 text-blood" />
            <span className="font-display text-lg uppercase tracking-wider">Quiet Hours Inc.</span>
          </div>
          <p className="mt-3 max-w-md font-mono text-[11px] leading-relaxed text-ash">
            This website is satire. Quiet Hours Inc. does not exist, offers no services, and has never harmed a
            neighbor, a subwoofer, or a leaf blower. No operatives were available for comment because they are
            fictional. Please resolve noise disputes like a reasonable adult.
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-ash">&copy; 2026 Quiet Hours Inc. &middot; Shhh.</p>
      </div>
    </footer>
  );
}

function Reticle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <circle cx="50" cy="50" r="34" />
      <circle cx="50" cy="50" r="14" />
      <path d="M50 2v30M50 68v30M2 50h30M68 50h30" />
      <circle cx="50" cy="50" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
