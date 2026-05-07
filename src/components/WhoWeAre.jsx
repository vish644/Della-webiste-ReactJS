import React from "react";
import img from "../assets/imges/Rectangle21.png";
import img1 from "../assets/imges/Rectangle22.png";
import img2 from "../assets/imges/Rectangle23.png";
import img3 from "../assets/imges/Rectangle24.png";
import img4 from "../assets/imges/Rectangle25.png";
import SubHeading from "../common/SubHeading";
const WhoWeAre = () => {
  return (
    <div
      id="whoweare"
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 "
    >
      {/* TEXT SECTION */}
      <div className="text-center space-y-4 md:space-y-5 w-full">
        <SubHeading
          text={"  With Opulence That outlasts occasions"}
          className={
            "font-normal font-subheading text-xs sm:text-sm uppercase bg-[var(--primary-gradient)] gradient-text p-2 md:p-0 tracking-widest"
          }
        />

        <h2 className="font-normal font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug">
          your{" "}
          <span className="bg-[var(--primary-gradient)] gradient-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-italicheading">
            love
          </span>{" "}
          Deserves the{" "}
          <span className="bg-[var(--primary-gradient)] gradient-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-italicheading">
            Grandest Stage.
          </span>
        </h2>

        <SubHeading
          text={
            " At Della Resorts, every wedding is personal, every detail intentional,crafted so you experience the day exactly as you always imagined it."
          }
          className={
            "font-light text-sm sm:text-base md:text-lg text-black/70 font-subheading  mx-auto leading-relaxed"
          }
        />
      </div>

      {/* SCROLL IMAGES */}
      <div className="overflow-hidden whitespace-nowrap mt-6 w-full">
        <div className="scroll-container flex gap-4 sm:gap-6">
          <img src={img} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img1} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img2} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img3} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img4} className="w-40 sm:w-48 md:w-60 shrink-0" />

          {/* duplicate */}
          <img src={img} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img1} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img2} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img3} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
          <img src={img4} className="w-40 sm:w-48 md:w-60 flex-shrink-0" />
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
