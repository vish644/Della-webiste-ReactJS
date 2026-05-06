import React from "react";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./components/Hero";
import WhoWeAre from "./components/WhoWeAre";
import Venues from "./components/Venues";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import WhyChooseUs from "./components/WhyChooseUs";
import Count from "./components/Count";

function App() {
  return (
    <div className="flex flex-col items-center justify-center 2xl:w-[1440px]">
      <Hero />
      <WhoWeAre />
      <Venues />
      <Count />
      <Gallery />
      <Testimonials />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}

export default App;
