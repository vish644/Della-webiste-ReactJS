import React, { useState } from "react";
import Heading from "../common/Heading";
import { useNavigate } from "react-router-dom";

const indoorData = [
  { title: "Ballroom", img: "./ballroom.jpg", route: "/#" },
  { title: "Ashem Vohu", img: "./ashem-vohu.png", route: "/#" },
  { title: "Mazda", img: "./mazda.png", route: "/#" },
  { title: "P18", img: "./p18.png", route: "/#" },
  { title: "Parvanda Tarosh", img: "./parvanda-taronish.png", route: "/#" },
  { title: "Maratha Banquet", img: "./maratha-banquet.jpg", route: "/#" },
];

const outdoorData = [
  { title: "Ballroom Lawn", img: "./ballroom-lawn.png", route: "/about" },
  { title: "Della Gallery Lawn", img: "./della-gallery-lawn.png", route: "/#" },
  { title: "Garden Villa Lawn", img: "./garden-villa-lawn.png", route: "/#" },
  { title: "P18 Lawn", img: "./p18-Lawn.jpg", route: "/#" },
  { title: "PNF Lawn", img: "./pnf-lawn.jpg", route: "/#" },
];

const Venues = () => {
  const [activeTab, setActiveTab] = useState("indoor");
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const data = activeTab === "indoor" ? indoorData : outdoorData;

  // Prevent undefined crash
  const currentItem = data[index] || data[0];

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % data.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-33.75 py-10 md:py-16 xl:py-20">
      {/* 🔹 Top Section (Heading + Tabs) */}
      <div className="flex justify-between items-start mb-6">
        {/* Left Content */}
        <div>
          <p className="text-xs tracking-[4px] text-[#C9A14A] mb-2">
            SPACES THAT SPEAK FOR THEMSELVES
          </p>

          <Heading className="text-black">
            <span className="text-[45px] gradient-text font-italicheading">
              Every Venue,
            </span>{" "}
            A Stage for Your Story
            <br />
          </Heading>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 lg:gap-8 mb-6 lg:mb-8">
        {/* Description */}
        <p className="text-gray-500">
          Nestled across 50 acres of lush landscape, our venues range from grand
          celebration lawns to dramatic cave settings. Each one designed to fit
          your vision.
        </p>

        {/* Right Tabs */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => {
              setActiveTab("indoor");
              setIndex(0);
            }}
            className={`px-8! py-3! text-sm border transition cursor-pointer ${
              activeTab === "indoor"
                ? "bg-[#C9A14A] text-white"
                : "border-[#C9A14A] text-[#C9A14A]"
            }`}
          >
            Indoor
          </button>

          <button
            onClick={() => {
              setActiveTab("outdoor");
              setIndex(0);
              navigate("/#");
            }}
            className={`px-8! py-3! text-sm border transition cursor-pointer ${
              activeTab === "outdoor"
                ? "bg-[#C9A14A] text-white"
                : "border-[#C9A14A] text-[#C9A14A]"
            }`}
          >
            Outdoor
          </button>
        </div>
      </div>

      {/* 🔹 Slider */}
      <div className="relative overflow-hidden">
        {/* Image */}
        <img
          src={currentItem.img}
          alt={currentItem.title}
          className="w-full h-125 object-cover"
        />

        {/* 🔥 Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent"></div>

        {/* Center Content */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center text-white">
          <p className="text-sm font-normal tracking-[3px] uppercase opacity-80 gradient-text">
            {activeTab}
          </p>

          <h3 className="text-xl font-heading font-medium my-2.5!">
            {currentItem.title}
          </h3>

          <div className="bg-black py-3! px-6! flex justify-center gap-2 cursor-pointer">
            <button
              className="text-sm flex items-center gradient-text cursor-pointer"
              onClick={() => navigate(currentItem.route)}
            >
              View Details <span>›</span>
            </button>
          </div>
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute cursor-pointer text-2xl left-6 bottom-1/4 -translate-y-1/2 w-10 h-10 gradient-bg rounded-full flex items-center justify-center text-black"
        >
          ‹
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute cursor-pointer text-2xl gradient-bg right-6 bottom-1/4 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-black"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {data.map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${
                i === index ? "bg-white" : "bg-white/50"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Venues;
