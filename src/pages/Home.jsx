import React from "react";
import Hero from "../components/Hero";
import WhoWeAre from "../components/WhoWeAre";
import Venues from "../components/Venues";
import Count from "../components/Count";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../Footer";

const Home = () => {
  return (
    <div className="flex flex-col items-center w-full max-w-360 mx-auto">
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
};

export default Home;
