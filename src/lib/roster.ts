export type Operative = {
  name: string;
  title: string;
  specialty: string;
  bio: string;
  tagline: string;
};

export const ROSTER: Operative[] = [
  {
    name: "Vivian Hale",
    title: "The Librarian",
    specialty: "Shushing. Terminally.",
    bio: "34 years behind the circulation desk. Has never once needed to say it twice.",
    tagline: "Shhh. It's already done.",
  },
  {
    name: "Dmitri \u201cDecibel\u201d Volkov",
    title: "Acoustic Liquidation Specialist",
    specialty: "Subwoofers, Harleys, car alarms",
    bio: "Once silenced a modified Civic exhaust from 400 yards. The Civic still won't talk about it.",
    tagline: "Your bass has dropped. Permanently.",
  },
  {
    name: "Gary",
    title: "Just Gary",
    specialty: "Unclear",
    bio: "Nobody knows what Gary does. Nobody asks. The street has been very quiet since Gary.",
    tagline: "Gary will handle it.",
  },
  {
    name: "Mrs. Pemberton",
    title: "HOA Enforcement (Retired)",
    specialty: "Paperwork-based neutralization",
    bio: "Has a binder. Nobody has seen the inside of the binder and lived to host another barbecue.",
    tagline: "Per Section 4, Clause 9: goodbye.",
  },
  {
    name: "Kevin",
    title: "Night Shift Operative",
    specialty: "10:00 PM \u2013 7:00 AM",
    bio: "Arrives during the drum solo. Leaves before the encore. There is no encore.",
    tagline: "Quiet hours are now enforced.",
  },
  {
    name: "The Mime",
    title: "Silent Partner",
    specialty: "Silence (fighting fire with fire)",
    bio: "Has never made a sound. Has never needed to. Is currently trapped in an invisible box behind you.",
    tagline: "\u2026",
  },
];

export const PHONE = "(555) 010-HUSH";
