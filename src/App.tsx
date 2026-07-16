/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AdmissionBanner } from './components/AdmissionBanner';
import { Academics } from './components/Academics';
import { Hostel } from './components/Hostel';
import { Gallery } from './components/Gallery';
import { Stats } from './components/Stats';
import { NewsEvents } from './components/NewsEvents';
import { RTE } from './components/RTE';
import { ResultList } from './components/ResultList';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';

export default function App() {
  return (
    <div className="font-sans antialiased text-white bg-[#050B18] selection:bg-[#C5A059] selection:text-[#050B18] min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <AdmissionBanner />
      <Academics />
      <ResultList />
      <Hostel />
      <RTE />
      <Gallery />
      <Stats />
      <NewsEvents />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
