import React from "react";
import ballroom from "../assets/separatePage/hero.png";
import Heading from "../common/Heading";
import SubHeading from "../common/SubHeading";

const About = () => {
  return (
    <div className="w-full flex flex-col gap-10">
      <section className="w-full h-screen relative flex p-20">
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

      <section>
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
    </div>
  );
};

export default About;
