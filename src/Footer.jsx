import React from "react";
import img from "../src/assets/della-wedding-new-logo-black.png";
const Footer = () => {
  return (
  <div className="bg-black text-white py-10">
  <aside className="font-footer md:flex justify-evenly items-center gap-6 px-6 text-primary-gradient">
    
    <div className="mb-4 md:mb-0">
      <img src={img} alt="Della Weddings Logo" />
    </div>

    <h4 className="font-bold text-xl cursor-pointer">Home</h4>
    <h4 className="font-bold text-xl cursor-pointer">Who We Are</h4>
    <h4 className="font-bold text-xl cursor-pointer">Venues</h4>
    <h4 className="font-bold text-xl cursor-pointer">Gallery</h4>
    <h4 className="font-bold text-xl cursor-pointer">Testimonials</h4>
    <h4 className="font-bold text-xl cursor-pointer">Why Della Weddings</h4>

  </aside>

  <hr className="my-6 border-gray-700" mx-10/>

  <div className="text-center text-sm font-normal space-y-3 mt-4 px-4 font-footer-small ">
    <p>2026 Della Group. All Right Reserved.</p>
    <p>Thoughtfully Curated & Marketed By Osumare</p>
  </div>
</div>
  );
};

export default Footer;
