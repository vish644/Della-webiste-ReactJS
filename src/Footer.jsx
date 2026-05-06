import React from "react";
import img from "../src/assets/della-wedding-new-logo-black.png";
const Footer = () => {
  return (
    <div className="bg-black text-white p-7">
      <aside className="md:flex justify-evenly space-y-3 items-center">
        <div>
          <img src={img} alt="Della Weddings Logo" />
        </div>
        <h4 className="font-bold text-xl cursor-pointer">Home</h4>
        <h4 className="font-bold text-xl cursor-pointer">Who We Are</h4>
        <h4 className="font-bold text-xl cursor-pointer">Venues</h4>
        <h4 className="font-bold text-xl cursor-pointer">Gallery</h4>
        <h4 className="font-bold text-xl cursor-pointer">Testimonials</h4>
        <h4 className="font-bold text-xl cursor-pointer">Why Della Weddings</h4>
      </aside>
      <hr />
      <div className="text-center text-sm font-normal space-y-3 mt-7">
        <p> 2026 Della Group. All Right Reserved. </p>
        <p>Thoughtfully Curated & Marketed By Osumare</p>
      </div>
    </div>
  );
};

export default Footer;
