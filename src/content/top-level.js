// Top-level pages: Contact, Practice Areas overview, Areas We Serve overview.

const contact = {
  kind: 'contact',
  slug: 'contact',
  crumb: 'Contact',
  title: 'Contact James Burns | Baldwin County, AL Attorney',
  description:
    'Request a free consultation with James M. Burns, Attorney at Law, for family law or criminal defense help in Fairhope, Foley and across Baldwin County.',
  label: 'Contact',
  h1: 'Contact James Burns',
  introTitle: 'Start with a conversation',
  sub: 'Tell us what is going on. A free, confidential first conversation is the place to start.',
  intro: [
    'Reaching out to a lawyer is often the hardest step, especially when you are worried about a court date, a family that is coming apart or a phone call you did not expect. You do not need to have everything figured out before you contact the office. A short description of what happened and how to reach you is enough to get started.',
    'James M. Burns represents people across Baldwin County in family law and criminal defense matters, and the office also helps with personal injury and wills and probate questions. Use the form below or call the office directly. The first conversation is free, and there is no obligation to hire the firm.',
  ],
  afterTitle: 'What happens after you reach out',
  after: [
    ['We review your message', 'Every inquiry is read by the office so that the right questions are ready when we call you back.'],
    ['A first conversation', 'James or the office will talk with you about what happened, any upcoming dates and what you hope to accomplish.'],
    ['Your options, explained', 'You will hear, in plain language, how matters like yours tend to move through the local courts and what choices you have.'],
    ['You decide the next step', 'If you choose to move forward, the office will explain how representation works. If not, you leave the conversation better informed.'],
  ],
  readyTitle: 'Helpful to have on hand',
  ready: [
    'Any paperwork you received: a citation, bond papers, a summons, a petition or a court notice',
    'Dates that matter, such as an arrest date, a court date or a deadline written on a document',
    'The names of the other people involved, so the office can check for conflicts',
    'A few notes on what happened, in your own words, while the details are fresh',
  ],
  responseNote:
    'The office reviews inquiries as they arrive and aims to respond as soon as it reasonably can, though response times vary with court schedules. If your matter is urgent, such as a court date in the next few days or a recent arrest, please call rather than waiting on the form. Please do not send confidential details through the form until you have spoken with the office.',
};

const practiceOverview = {
  kind: 'practice-overview',
  slug: 'practice-areas',
  crumb: 'Practice Areas',
  title: 'Practice Areas | James Burns, Baldwin County, AL',
  description:
    'Criminal defense, family law, personal injury and wills and probate for Baldwin County, Alabama. See how James M. Burns can help with your legal matter.',
  label: 'Practice Areas',
  h1: 'Practice Areas',
  sub: 'Four areas of law, one local attorney, and a straightforward approach to every case.',
  introTitle: 'Focused help for the moments that matter',
  intro: [
    'Most people contact a lawyer during one of the hardest stretches of their lives: after an arrest, in the middle of a separation, after an injury or when a family member has passed away. James M. Burns has practiced law for more than 20 years, and he brings the same steady approach to each of these situations.',
    'His practice centers on criminal defense and family law for Baldwin County residents and visitors. The office also helps clients with personal injury claims and with wills and probate. Choose an area below to see the issues it covers and how a case typically moves forward.',
  ],
  areas: [
    {
      slug: 'criminal-defense',
      text: 'From DUI stops on Highway 59 to felony allegations in circuit court, James defends people at every stage, beginning with the first appearance. He reviews the evidence closely, explains the possible outcomes and prepares for negotiation or trial.',
      links: ['dui-defense', 'drug-crimes', 'assault', 'preliminary-hearings'],
      cta: 'Explore Criminal Defense',
    },
    {
      slug: 'family-law',
      text: 'Divorce, custody, child support and the changes that follow can reshape a family. James helps parents and spouses reach workable agreements when possible and stands up for them in court when necessary.',
      links: ['divorce', 'child-custody', 'child-support', 'alimony'],
      cta: 'Explore Family Law',
    },
    {
      slug: 'personal-injury',
      text: 'If someone else’s carelessness left you hurt, the medical bills, missed work and insurance calls can pile up quickly. The office can review what happened and talk through whether a claim makes sense for you.',
      cta: 'Explore Personal Injury',
    },
    {
      slug: 'wills-probate',
      text: 'A simple, well-prepared will can spare your family a great deal of uncertainty. When a loved one passes, the office can also guide the family through probate one step at a time.',
      cta: 'Explore Wills & Probate',
    },
  ],
  why: {
    title: 'One attorney who knows this county',
    text: [
      'James is a lifelong Gulf Coast resident, born in Mobile and raised in Pensacola. He is a member of the Alabama State Bar and The Florida Bar, and he knows the judges, prosecutors and lawyers who work in Baldwin County courtrooms.',
    ],
    points: [
      ['Personal attention', 'Your matter is handled by James himself, with the time and attention it deserves.'],
      ['Plain language', 'Legal terms are explained clearly, so you always understand what is happening and why.'],
      ['Honest guidance', 'You will get a realistic view of your options, including the risks, before any decision is made.'],
      ['Free consultation', 'The first conversation costs nothing and carries no obligation to hire the firm.'],
    ],
  },
};

const areasOverview = {
  kind: 'areas-overview',
  slug: 'areas-we-serve',
  crumb: 'Areas We Serve',
  title: 'Areas We Serve in Baldwin County, AL | James Burns',
  description:
    'James M. Burns represents clients in Fairhope, Daphne, Gulf Shores, Orange Beach, Foley, Summerdale, Robertsdale, Loxley, Alberta and all of Baldwin County.',
  label: 'Areas We Serve',
  h1: 'Areas We Serve',
  sub: 'From the Eastern Shore of Mobile Bay to the Gulf beaches, and every town along the way.',
  introTitle: 'Local representation across Baldwin County',
  intro: [
    'Baldwin County stretches from the quiet bayfront streets of Fairhope and Daphne to the busy beaches of Gulf Shores and Orange Beach, with farm towns like Summerdale, Robertsdale and Loxley in between. Each community is different, and so are the legal issues people bring to the office.',
    'James M. Burns represents residents and visitors in all of these places. Choose a city below to learn about the matters he handles most often there, the local landmarks you may know, and the practice pages most relevant to that area.',
    'Do not see your town listed? The office also helps people in the other towns and rural communities spread across Baldwin County. If your matter is in Baldwin County, a short call is the easiest way to find out how James can help.',
  ],
  local: {
    title: 'One county, many kinds of cases',
    text: [
      'On the Eastern Shore, many clients come to the office with divorce, custody and other family matters, often involving homes, businesses and retirement savings. Along Highway 59 and on the coast, the mix shifts toward DUI stops, drug charges and other criminal matters, especially during the busy months from April through September, when beach traffic fills the highway.',
      'Many clients also find that their legal matters cross town lines. A divorce filed by a Daphne family may involve a rental condo in Gulf Shores, and a DUI stop in Loxley may involve a driver who lives in Fairhope. Because James practices across the whole county, he can follow a case wherever it leads without handing it off.',
      'Wherever your case begins, the same approach applies: a careful look at the facts, honest advice about your options and steady representation from the first call until the matter is resolved. If you live outside Alabama and were charged while visiting, the office can explain what your case may require from you.',
    ],
  },
};

export default [contact, practiceOverview, areasOverview];
