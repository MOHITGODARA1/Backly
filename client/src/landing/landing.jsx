import Navigation from "../components/sections/Navigation";
import Hero from "../components/sections/Hero";
import WhatWeDo from "../components/sections/WhatWeDo";
import BacklyGlobe from "../components/sections/BacklyGlobe";
import Stats from "../components/sections/Stats";
import TrustedBy from "../components/sections/TrustedBy";
import TechStack from "../components/sections/TechStack";
import OpenSource from "../components/sections/OpenSource";
import Footer from "../components/sections/Footer";

function Landing() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        <Hero />
        <WhatWeDo />
        <BacklyGlobe />
        <Stats />
        <TrustedBy />
        <TechStack />
        <OpenSource />
      </main>
      <Footer />
    </>
  );
}

export default Landing;