import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PlanWeddingForm from "../common/PlanWeddingForm";
import Connect from "../assets/connect.png";
import Icons from "../common/Icons";

const ColorArrow = () => {
  return (
    <svg
      width="8"
      height="14"
      viewBox="0 0 8 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.411 13.414L0 12L5.289 6.707L0 1.414L1.415 0L6.7 5.293C7.07494 5.66806 7.28557 6.17667 7.28557 6.707C7.28557 7.23733 7.07494 7.74594 6.7 8.121L1.411 13.414Z"
        fill="url(#paint0_linear_1069_448)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1069_448"
          x1="0"
          y1="6.707"
          x2="7.28557"
          y2="6.707"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D4AD68" />
          <stop offset="1" stopColor="#AA7215" />
        </linearGradient>
      </defs>
    </svg>
  );
};

const Hero = () => {
  const bottomList = [
    "Destination Weddings",
    "Venues & Décor",
    "Dining & Cuisine",
    "Bespoke Stays",
  ];

  const navigate = useNavigate();

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [openHamburger, setOpenHamburger] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  const handlePlanMyWeddingForm = () => {
    setIsFormOpen(true);
  };

  return (
    <section className="w-full">
      <section className="h-screen min-h-125 relative w-full hero">
        <video
          autoPlay
          muted
          playsInline
          loop
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/HeroVideo.mp4"
        ></video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/70"></div>

        <div className="absolute w-full h-full flex flex-col items-center">
          <header className="w-full flex items-center justify-between py-3 px-20 max-md:px-10 max-sm:px-4 ">
            <img
              className="w-[83px] max-sm:w-[42px]"
              src="/DellaLogo.png"
              alt=""
            />
            <div className="flex gap-6 max-sm:hidden">
              <button
                onClick={() => navigate("/about")}
                className="flex items-center justify-center text-base max-sm:text-sm gradient-bg px-6 py-3 max-sm:px-3 max-sm:py-2 h-fit gap-3  "
              >
                <span> Explore Venues </span>
                <svg
                  width="8"
                  height="14"
                  viewBox="0 0 8 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.411 13.414L0 12L5.289 6.707L0 1.414L1.415 0L6.7 5.293C7.07494 5.66806 7.28557 6.17667 7.28557 6.707C7.28557 7.23733 7.07494 7.74594 6.7 8.121L1.411 13.414Z"
                    fill="black"
                  />
                </svg>
              </button>
              <button
                className="flex items-center justify-center text-base max-sm:text-sm  bg-black px-6 py-3 max-sm:px-3 max-sm:py-2 h-fit gap-3  "
                onClick={handlePlanMyWeddingForm}
              >
                <span className="gradient-text">Plan My Wedding </span>
                <svg
                  width="8"
                  height="14"
                  viewBox="0 0 8 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.411 13.414L0 12L5.289 6.707L0 1.414L1.415 0L6.7 5.293C7.07494 5.66806 7.28557 6.17667 7.28557 6.707C7.28557 7.23733 7.07494 7.74594 6.7 8.121L1.411 13.414Z"
                    fill="url(#paint0_linear_1069_448)"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_1069_448"
                      x1="0"
                      y1="6.707"
                      x2="7.28557"
                      y2="6.707"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#D4AD68" />
                      <stop offset="1" stopColor="#AA7215" />
                    </linearGradient>
                  </defs>
                </svg>
              </button>
            </div>

            <div className="p-px gradient-bg sm:hidden">
              <div
                onClick={() => setOpenHamburger(!openHamburger)}
                className="bg-black p-2 relative"
              >
                <Icons.Hamburger className="text-[#d4ad68]" />
                {openHamburger && (
                  <div className="p-px gradient-bg absolute z-10 top-[115%] right-0">
                    <div className=" bg-black text-[#d4ad68] p-4 flex flex-col gap-2">
                      <button className="gradient-text text-nowrap hover:underline flex gap-3 items-center justify-between">
                        Explore Venues
                        <ColorArrow />
                      </button>
                      <button className="gradient-text text-nowrap hover:underline flex gap-3 items-center justify-between">
                        Plan My Wedding
                        <ColorArrow />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>
          <div className="line bg-white h-[2px] w-full opacity-50"></div>

          {/* Middle Content  */}
          <div className="h-full max-sm:w-full flex flex-col items-center justify-center px-20 max-sm:px-4 max-md:px-10 max-lg:px-10">
            <div className="flex flex-col items-center gap-3">
              <h3 className="gradient-text text-center text-sm uppercase tracking-[32%]">
                Della Weddings & Celebrations
              </h3>
              <h1 className="font-normal font-heading text-[64px] leading-18.5 max-sm:text-[30px] max-sm:leading-relaxed max-md:text-4xl max-lg:text-4xl max-xl:text-5xl text-white text-center">
                Where Every Wedding Ascends
              </h1>
              <h1 className="font-italicheading gradient-text text-[64px] leading-18.5 max-sm:text-3xl max-md:text-4xl max-lg:text-4xl max-xl:text-5xl text-white text-center">
                Into Grandeur.
              </h1>
              <p className="text-xl font-subheading  max-sm:text-base text-white opacity-80 text-center max-sm:px-6">
                Designed for a love that refuses to be forgotten.
              </p>
            </div>
          </div>

          {/* Connect  */}
          <div className="flex flex-col gap-3 max-sm:gap-2 absolute bottom-10 right-10 max-sm:bottom-4 max-sm:right-4 max-md:bottom-6 max-md:right-6">
            {/* options  */}
            {isConnectOpen && (
              <div className="flex flex-col gap-3 max-sm:gap-2">
                <a
                  href="mailto:info@dellaweddings.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="max-sm:w-8 max-md:w-10 w-12 max-sm:h-8 max-md:h-10 h-12 rounded-full gradient-bg shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300"
                >
                  <Icons.document className="size-6 max-sm:size-4 max-md:size-5" />
                </a>
                <a
                  href="tel:+917841028093"
                  className="max-sm:w-8 max-md:w-10 w-12 max-sm:h-8 max-md:h-10 h-12 rounded-full gradient-bg shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300"
                >
                  <Icons.contact className="size-6 max-sm:size-4 max-md:size-5" />
                </a>
                <a
                  href="https://wa.me/917841028093"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="max-sm:w-8 max-md:w-10 w-12 max-sm:h-8 max-md:h-10 h-12 rounded-full gradient-bg shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300"
                >
                  <Icons.whatsapp className="size-6 max-sm:size-4 max-md:size-5" />
                </a>
              </div>
            )}

            {/* Main button  */}
            <button className="max-sm:w-8 max-md:w-10 w-12 max-sm:h-8 max-md:h-10 h-12 cursor-pointer">
              <img
                src={Connect}
                onClick={() => setIsConnectOpen(!isConnectOpen)}
                className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
                alt="Connect"
              />
            </button>
          </div>
        </div>

        {/* Form  */}
        {isFormOpen && (
          <div
            className="fixed inset-0 bg-black/20 flex items-center justify-center z-50"
            onClick={() => setIsFormOpen(false)}
          >
            <div
              className="bg-white w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <PlanWeddingForm onclose={() => setIsFormOpen(false)} />
            </div>
          </div>
        )}
      </section>
      {/* Bottom Line  */}
      <div className="flex max-md:flex-wrap justify-evenly bg-black w-full py-10 drop-shadow-sm border border-x-0 border-b-0 border-t-[#D4AD68] drop-shadow-[#000000]">
        {bottomList.map((text, index) => (
          <>
            {index !== 0 && (
              <div className="max-md:hidden h-6 w-px gradient-bg"></div>
            )}
            <div className="gradient-text max-md:w-1/2 text-center max-md:py-4 max-sm:py-2 max-xl:text-xs uppercase tracking-[32%]">
              {text}
            </div>
          </>
        ))}
      </div>
    </section>
  );
};

export default Hero;
