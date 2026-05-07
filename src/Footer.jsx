import React from "react";
import img from "../src/assets/della-wedding-new-logo-black.png";
const Footer = () => {
  return (
    <div className="bg-black w-full">
      <div className="bg-black text-white py-8 sm:py-16 px-10 w-full space-y-10 max-w-360 mx-auto">
        <aside className=" flex flex-col md:flex-row justify-evenly items-center gap-4 sm:gap-6 px-4 sm:px-6 text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <img
              src={img}
              alt="Della Weddings Logo"
              className="w-20 h-20 sm:w-auto mx-auto md:mx-0"
            />
          </div>

        <a href="#home">
          {" "}
          <h4 className="font-bold text-base sm:text-lg md:text-xl cursor-pointer font-footer">
            Home
          </h4>
        </a>
        <a href="#whoweare">
          <h4 className="font-bold text-base sm:text-lg md:text-xl cursor-pointer font-footer ">
            Who We Are
          </h4>
        </a>
        <a href="#venues">
          <h4 className="font-bold text-base sm:text-lg md:text-xl cursor-pointer font-footer">
            Venues
          </h4>
        </a>
        <a href="#gallery">
          <h4 className="font-bold text-base sm:text-lg md:text-xl cursor-pointer font-footer">
            Gallery
          </h4>
        </a>
        <a href="#testimonials">
          <h4 className="font-bold text-base sm:text-lg md:text-xl cursor-pointer font-footer">
            Testimonials
          </h4>
        </a>
        <a href="#whychooseus">
          <h4 className="font-bold text-base sm:text-lg md:text-xl cursor-pointer font-footer">
            Why Della Weddings
          </h4>
        </a>
      </aside>

        <hr className="my-6 border-gray-700 mx-4 sm:mx-10" />

      <div className="text-center text-xs sm:text-sm font-normal  pt-10 px-4 font-footer-small space-y-2">
        <p>2026 Della Group. All Right Reserved.</p>
        <p>
          Thoughtfully Curated & Marketed By{" "}
          <span className="font-bold text-sm font-footer-small">Osumare </span>
        </p>
      </div>
    </div>
    </div>
  );
};

export default Footer;
