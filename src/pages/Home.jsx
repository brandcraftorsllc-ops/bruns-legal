import Seo from '../components/Seo';
import { homeSeo } from '../data/pages';
import Hero from '../sections/home/Hero';
import PracticeAreas from '../sections/home/PracticeAreas';
import WhatToExpect from '../sections/home/WhatToExpect';
import WhyChoose from '../sections/home/WhyChoose';
import FamilyLaw from '../sections/home/FamilyLaw';
import CriminalDefense from '../sections/home/CriminalDefense';
import Highway59 from '../sections/home/Highway59';
import AreasWeServe from '../sections/home/AreasWeServe';
import PracticeExtras from '../sections/home/PracticeExtras';
import BaldwinCounty from '../sections/home/BaldwinCounty';
import Contact from '../sections/home/Contact';

export default function Home() {
  return (
    <main>
      <Seo {...homeSeo} />
      <Hero />
      <PracticeAreas />
      <WhatToExpect />
      <WhyChoose />
      <FamilyLaw />
      <CriminalDefense />
      <Highway59 />
      <AreasWeServe />
      <PracticeExtras />
      <BaldwinCounty />
      <Contact />
    </main>
  );
}
