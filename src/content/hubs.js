// Practice-area hub pages. (Personal Injury and Wills & Probate have no child
// pages, so they are full service pages in other-practice.js.)
import { criminalDefenseItems, familyLawItems } from '../data/navigation.js';

const cdSlugs = criminalDefenseItems.map((i) => i.slug);
const flSlugs = familyLawItems.map((i) => i.slug);

const criminalDefense = {
  kind: 'hub',
  slug: 'criminal-defense',
  crumb: 'Criminal Defense',
  title: 'Baldwin County Criminal Defense Lawyer | James Burns',
  description:
    'Criminal defense across Baldwin County, AL: DUI, drug charges, assault, theft, probation violations and more. Talk with James M. Burns about your case.',
  label: 'Criminal Defense',
  h1: 'Criminal Defense in Baldwin County, Alabama',
  sub: 'A charge is the start of a process, not the end of the story. Get a defense that begins on day one.',
  card: 'DUI, drug charges, assault, theft, probation and every stage from the first appearance forward.',
  image: {
    use: 'img:courtroom',
    alt: 'A warm Southern courtroom with an oak judge’s bench, law books and a brass desk lamp',
    icon: 'gavel',
  },
  introTitle: 'Defending people, not case numbers',
  intro: [
    'Being arrested or receiving a summons can turn an ordinary week upside down. Questions arrive all at once: Will I lose my job? What happens to my license? Do I have to go to court, and what should I say when I get there? James M. Burns has spent more than 20 years answering those questions for people in difficult situations, beginning with criminal litigation work for the State of Florida from 1996 to 1999.',
    'Today he defends clients throughout Baldwin County, from the Eastern Shore to the beach towns and the communities along Highway 59. He knows the local judges, prosecutors and lawyers, and he takes the time to explain each step in plain language so you can make decisions with a clear head. Choose a city or a charge below to learn more about how he approaches cases like yours.',
  ],
  groups: [
    {
      eyebrow: 'By Location',
      title: 'Criminal Defense Near You',
      intro:
        'Each community in Baldwin County has its own rhythm, its own roads and its own local court routines. These pages look at the charges people most often face in specific towns.',
      slugs: cdSlugs.slice(0, 14),
    },
    {
      eyebrow: 'By Charge',
      title: 'Charges and Proceedings We Defend',
      intro:
        'From a first misdemeanor to a serious felony allegation, every charge deserves a careful look at the evidence and an honest conversation about the options.',
      slugs: cdSlugs.slice(14),
    },
  ],
  why: {
    title: 'Why a local defense lawyer matters here',
    text: [
      'Criminal cases in Baldwin County can move through municipal courts, district court and circuit court, and each has its own way of handling schedules, offers and hearings. A lawyer who works in these courtrooms regularly can anticipate what comes next and prepare you for it.',
      'That local familiarity is not a shortcut around the law. It is a practical advantage: knowing how the people involved tend to approach cases helps James give you realistic expectations and build a defense that fits the facts.',
    ],
    points: [
      ['Early involvement', 'The first decisions in a case often shape the rest, so James works to get involved before the first court date when possible.'],
      ['Straight answers', 'You will hear where your case stands and what the realistic paths forward look like, without sugarcoating.'],
      ['Visitors welcome', 'Many people charged here live out of state. James helps visitors understand what can be handled without repeated trips back.'],
      ['Ready for either path', 'Some cases resolve through negotiation and others go to trial. Preparation for both starts at the beginning.'],
    ],
  },
  faq: [
    ['What should I do right after an arrest in Baldwin County?', 'Stay calm, keep every piece of paperwork you were given and avoid discussing the case with anyone except a lawyer. Calls from jail are usually recorded, so save the details for a private conversation.'],
    ['Do I need a lawyer for my first court date?', 'Having a lawyer at the first appearance can help you avoid mistakes, understand any offer and protect options that may disappear later. It is worth calling before that date arrives.'],
    ['Can you take my case if I live in another state?', 'Yes. Many people charged in Baldwin County are visitors. James can explain what the court expects and which steps may be handled without you traveling back.'],
    ['How much does a criminal defense consultation cost?', 'The first consultation is free. If you decide to hire the firm, the fee arrangement will be explained clearly before any work begins.'],
  ],
};

const familyLaw = {
  kind: 'hub',
  slug: 'family-law',
  crumb: 'Family Law',
  title: 'Baldwin County Family Law Attorney | James Burns',
  description:
    'Family law help in Baldwin County, AL: divorce, custody, child support, alimony, relocation, paternity and property division, with James M. Burns.',
  label: 'Family Law',
  h1: 'Family Law in Baldwin County, Alabama',
  sub: 'Divorce, custody and support decisions shape the years ahead. Make them with steady, clear guidance.',
  card: 'Divorce, custody, support, alimony, relocation, paternity and property division, handled with discretion.',
  image: {
    use: 'gen:practice-family-law',
    alt: 'A parent and child walking hand in hand along the shore of Mobile Bay at sunset, seen from behind',
    icon: 'users',
  },
  flip: true,
  introTitle: 'When family life and the law meet',
  intro: [
    'Family law matters are rarely just legal problems. They involve children, homes, finances and the relationships you will carry with you long after the paperwork is filed. James M. Burns represents parents, spouses and former spouses across Baldwin County with a calm, practical approach that keeps the focus on what matters most to you.',
    'Some families are able to reach agreements with a little structure and good information. Others need a firm advocate in the courtroom. James has more than 20 years of practice behind him, and he will help you understand which path fits your situation, what the process tends to look like locally and how to protect your children and your future along the way.',
  ],
  groups: [
    {
      eyebrow: 'Family Law Services',
      title: 'How We Can Help Your Family',
      intro:
        'Choose a topic to see the issues involved, how James approaches them and what to expect as your matter moves forward.',
      slugs: flSlugs,
    },
  ],
  why: {
    title: 'Family cases are local cases',
    text: [
      'Divorce, custody and support cases for Baldwin County families are handled in local courts, where judges see many families and each courtroom has its own expectations about paperwork, scheduling and conduct. Familiarity with those routines helps a case stay organized and keeps surprises to a minimum.',
      'Local knowledge also matters outside the courthouse. School zones, commutes between the Eastern Shore and the beaches, seasonal work in tourism and family ties across the bay all come up in real parenting plans and support discussions. James has lived on the Gulf Coast his whole life and understands those details.',
    ],
    points: [
      ['Discretion', 'Sensitive family and financial matters are handled privately and professionally.'],
      ['Children first', 'Parenting plans are built around stability and the day-to-day needs of the children involved.'],
      ['Clear options', 'You will understand the difference between settling, mediating and asking a judge to decide.'],
    ],
  },
  faq: [
    ['Do we have to go to court to settle a family matter?', 'Many family matters are resolved by agreement, sometimes with the help of a mediator. A judge still reviews and approves the final terms so they can be enforced.'],
    ['What should I bring to a family law consultation?', 'Bring any court papers you have received, a summary of your income and major assets, and a list of questions. For custody matters, notes about the children’s schedules are helpful.'],
    ['Can my spouse and I share one lawyer?', 'A lawyer can represent only one side in a divorce or custody case. The other spouse may hire separate counsel or represent themselves.'],
    ['Will my family matter be kept private?', 'Court filings are often public, but sensitive information can sometimes be limited, and settlement can keep many details out of the courtroom. Discretion is part of every case.'],
  ],
};

export default [criminalDefense, familyLaw];
