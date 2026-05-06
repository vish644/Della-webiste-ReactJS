import React from "react";
import img from "../assets/imges/Rectangle21.png";
import img1 from "../assets/imges/Rectangle22.png";
import img2 from "../assets/imges/Rectangle23.png";
import img3 from "../assets/imges/Rectangle24.png";
import img4 from "../assets/imges/Rectangle25.png";
const WhoWeAre = () => {
  return (
    <div>
      <div>
        <aside className="w-full min-h-screen">
          <div className="space-y-5 text-center ">
            <p className="font-normal font-subheading text-sm uppercase bg-[var(--primary-gradient)] gradient-text">
              With Opulence That outlasts occasions
            </p>
            <h2 className="font-normal font-heading text-5xl">
              your{" "}
              <span className=" bg-[var(--primary-gradient)] gradient-text text-6xl font-italicheading">
                love
              </span>{" "}
              Deserves the{" "}
              <span className=" bg-[var(--primary-gradient)] gradient-text text-6xl font-italicheading">
                Grandest Stage.
              </span>
            </h2>
            <p className="font-light text-lg text-black/70 mt-3 font-subheading">
              At Della Resorts, every wedding is personal, every detail
              intentioal, Crafted so you experience the day exactly as you
              always imagined it
            </p>
          </div>
          <div className="overflow-hidden whitespace-nowrap">
            <div className="scroll-container flex gap-6">
              {/* Duplicate images for smooth loop */}
              <img src={img} className="w-60" />
              <img src={img1} className="w-60" />
              <img src={img2} className="w-60" />
              <img src={img3} className="w-60" />
              <img src={img4} className="w-60" />
              

              {/* Repeat same images */}
              <img src={img} className="w-60" />
              <img src={img1} className="w-60" />
              <img src={img2} className="w-60" />
              <img src={img3} className="w-60" />
              <img src={img4} className="w-60" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default WhoWeAre;
