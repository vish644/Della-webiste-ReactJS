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
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="flex flex-col items-center w-full max-w-360 mx-auto">
      <Outlet />
    </div>
  );
}

export default App;
