import Icons from "../common/Icons";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import PlanWeddingForm from "../common/PlanWeddingForm";

const Hero = () => {
  const bottomList = [
    "Destination Weddings",
    "Venues & Décor",
    "Dining & Cuisine",
    "Bespoke Stays",
  ];

  const navigate = useNavigate();

  const [isFormOpen, setIsFormOpen] = useState(false);

  const handlePlanMyWeddingForm = () => {
    setIsFormOpen(true);
  };

  return (
    <section className="h-screen min-h-[500px] relative w-full hero" id="home">
      <video
        autoplay
        loop
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/HeroVideo.mp4"
      ></video>
      <div className="absolute top-0 left-0 w-full h-full bg-black/70"></div>

      <div className="absolute w-full h-full flex flex-col items-center">
        <header className="w-full flex items-center justify-between py-3 px-20 max-md:px-10 max-sm:px-4 ">
          <img
            className="w-[83px] max-sm:w-[30px]"
            src="/DellaLogo.png"
            alt=""
          />
          <div className="flex gap-6">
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
                    <stop stop-color="#D4AD68" />
                    <stop offset="1" stop-color="#AA7215" />
                  </linearGradient>
                </defs>
              </svg>
            </button>
          </div>
        </header>
        <div className="line bg-white h-[2px] w-full opacity-50"></div>

        <div className="h-full max-sm:w-full flex flex-col items-center justify-center px-20 max-sm:px-4 max-md:px-10 max-lg:px-10">
          <div className="flex flex-col items-center gap-3">
            <h3 className="gradient-text text-center text-sm uppercase tracking-[32%]">
              Della Weddings & Celebrations
            </h3>
            <h1 className="font-normal font-heading text-[64px] leading-[74px] max-sm:text-3xl max-md:text-4xl max-lg:text-4xl max-xl:text-5xl text-white text-center">
              Where Every Wedding Ascends
            </h1>
            <h1 className="font-italicheading gradient-text text-[64px] leading-[74px] max-sm:text-3xl max-md:text-4xl max-lg:text-4xl max-xl:text-5xl text-white text-center">
              Into Grandeur.
            </h1>
            <p className="text-xl font-subheading  max-sm:text-base text-white opacity-80 text-center max-sm:px-6">
              Designed for a love that refuses to be forgotten.
            </p>
          </div>
        </div>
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
      </div>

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
  );
};

export default Hero;
