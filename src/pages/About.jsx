import React, { useState } from "react";
import ballroom from "../assets/separatePage/hero.png";
import area from "../assets/separatePage/area.svg";
import maxcapacity from "../assets/separatePage/maxcapacity.svg";
import rings from "../assets/separatePage/rings.svg";
import cocktail from "../assets/separatePage/cocktail.svg";
import briefcase from "../assets/separatePage/briefcase.svg";
import lock from "../assets/separatePage/lock.svg";
import location from "../assets/separatePage/location.svg";
import contact from "../assets/separatePage/contact.svg";
import otherImage1 from "../assets/separatePage/otherImage1.png";
import otherImage2 from "../assets/separatePage/otherImage2.jpg";
import otherImage3 from "../assets/separatePage/otherImage3.png";
import otherImage4 from "../assets/separatePage/otherImage4.png";
import otherImage5 from "../assets/separatePage/otherImage5.png";
import { useNavigate } from "react-router-dom";
import Heading from "../common/Heading";
import SubHeading from "../common/SubHeading";
import PlanWeddingForm from "../common/PlanWeddingForm";

const About = () => {
  const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const capacityList = [
    { text: "14,000 sq.ft.", img: area },
    { text: "600 pax", img: maxcapacity },
  ];

  const IdealForList = [
    { text: "Luxury Weddings & Receptions", img: rings },
    { text: "Engagement & Cocktail Evenings", img: cocktail },
    { text: "Corporate Events & Conferences", img: briefcase },
    { text: "Private Celebrations", img: lock },
  ];

  return (
    <div className="w-full flex flex-col gap-10">
      <section className="w-full h-screen relative flex p-20 max-lg:px-10 max-sm:px-6">
        <div className="absolute top-0 left-0 w-full h-full herobg"></div>
        <img
          src={ballroom}
          className="absolute top-0 left-0 w-full h-full object-cover"
          alt=""
        />

        <div className="relative z-10 font-subheading uppercase tracking-[32%] font-semibold text-xl text-white">
          Home &gt; Ballroom Lawn
        </div>
      </section>

      <section className="px-20 max-lg:px-10 max-sm:px-6">
        <h3 className="uppercase font-subheading tracking-[32%] gradient-text text-center">
          Outdoor
        </h3>
        <div className="w-full text-center">
          <Heading>Ballroom Lawn</Heading>
        </div>

        <SubHeading
          text={
            "The Outdoor Ballroom at Della offers a sophisticated setting for weddings and premium events. Featuring high ceilings, statement chandeliers, and refined interiors, the space is designed to host large-scale gatherings while maintaining an intimate and luxurious ambiance."
          }
          className="text-center"
        />
      </section>

      <section className="details grid grid-cols-4 gap-6 px-20 max-lg:px-10 max-sm:px-6">
        <div className="flex flex-col gap-6 max-md:gap-5 max-sm:gap-4  max-md:col-span-2 max-sm:col-span-4">
          <h3 className="font-heading text-2xl font-semibold">Capacity</h3>
          {capacityList.map((item, i) => (
            <div className="flex gap-3">
              <img
                className="size-6 max-xl:size-5 max-lg:size-4"
                src={item.img}
                alt=""
              />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6 max-md:gap-5 max-sm:gap-4  max-md:col-span-2 max-sm:col-span-4 ">
          <h3 className="font-heading text-2xl font-semibold">Ideal For</h3>
          {IdealForList.map((item, i) => (
            <div className="flex gap-3">
              <img
                className="size-6 max-xl:size-5 max-lg:size-4"
                src={item.img}
                alt=""
              />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6  max-md:gap-5 max-sm:gap-4 max-md:col-span-2 max-sm:col-span-4">
          <h3 className="font-heading text-2xl font-semibold">Location</h3>

          <div className="flex gap-3">
            <img
              className="size-6 max-xl:size-5 max-lg:size-4"
              src={location}
              alt=""
            />
            <div className="flex flex-col gap-6">
              Della Resorts, Kunegaon, Lonavala, Maharashtra{" "}
            </div>
          </div>
          <span className="gradient-text px-8 font-subheading text-lg">
            View on Map
          </span>
        </div>
        <div className="flex flex-col gap-6  max-md:gap-5 max-sm:gap-4 max-md:col-span-2 max-sm:col-span-4">
          <h3 className="font-heading text-2xl font-semibold">Contact</h3>

          <div className="flex gap-3">
            <img
              className="size-6 max-xl:size-5 max-lg:size-4"
              src={contact}
              alt=""
            />
            <span> +91 22 4893 0000</span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-4  md:grid-rows-2 gap-5 px-20 max-lg:px-10 max-sm:px-6">
        <div className="col-span-2 row-span-2 max-md:col-span-4">
          <img
            className="w-full h-full object-cover"
            src={otherImage1}
            alt=""
          />
        </div>
        <div className="col-span-1 row-span-1 max-md:col-span-2">
          <img
            className="w-full h-full object-cover"
            src={otherImage2}
            alt=""
          />
        </div>
        <div className="col-span-1 row-span-1 max-md:col-span-2">
          <img
            className="w-full h-full object-cover"
            src={otherImage3}
            alt=""
          />
        </div>
        <div className="col-span-1 row-span-1 max-md:col-span-2">
          <img
            className="w-full h-full object-cover"
            src={otherImage4}
            alt=""
          />
        </div>
        <div className="col-span-1 row-span-1 max-md:col-span-2">
          <img
            className="w-full h-full object-cover"
            src={otherImage5}
            alt=""
          />
        </div>
      </section>

      <section className="px-20 max-lg:px-10 pb-10 max-sm:px-6 flex flex-col gap-6 items-center">
        <Heading className="w-2/3 max-md:w-full text-center">
          <span className="font-normal"> Experience </span>
          <span className="font-italicheading font-normal gradient-text">
            luxury, scale, and flawless execution
          </span>{" "}
          <span className="font-normal"> all in one iconic venue.</span>
        </Heading>
        <main className="flex w-full justify-center gap-6">
          <div className="p-px gradient-bg">
            <button
              className="flex items-center justify-center text-base max-sm:text-sm  bg-white px-6 py-3 max-sm:px-3 max-sm:py-2 h-fit gap-3  "
              onClick={() => navigate("/")}
            >
              <svg
                width="8"
                height="14"
                viewBox="0 0 8 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.87416 13.414L7.28516 12L1.99616 6.707L7.28516 1.414L5.87016 0L0.585155 5.293C0.210213 5.66806 -0.000417709 6.17667 -0.000417709 6.707C-0.000417709 7.23733 0.210213 7.74594 0.585155 8.121L5.87416 13.414Z"
                  fill="url(#paint0_linear_1089_633)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_1089_633"
                    x1="7.28516"
                    y1="6.707"
                    x2="-0.000417709"
                    y2="6.707"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#D4AD68" />
                    <stop offset="1" stopColor="#AA7215" />
                  </linearGradient>
                </defs>
              </svg>

              <span className="gradient-text">Back To Home</span>
            </button>
          </div>

          <div className="p-px gradient-bg">
            <button
              className="flex items-center justify-center text-base max-sm:text-sm  gradient-bg px-6 py-3 max-sm:px-3 max-sm:py-2 h-fit gap-3  "
              onClick={() => setIsFormOpen(true)}
            >
              <span className="text-white">Plan My Wedding </span>
              <svg
                width="8"
                height="14"
                viewBox="0 0 8 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.411 13.414L0 12L5.289 6.707L0 1.414L1.415 0L6.7 5.293C7.07494 5.66806 7.28557 6.17667 7.28557 6.707C7.28557 7.23733 7.07494 7.74594 6.7 8.121L1.411 13.414Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        </main>
      </section>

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
    </div>
  );
};

export default About;
