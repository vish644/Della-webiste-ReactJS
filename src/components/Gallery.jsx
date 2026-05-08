import React from "react";
import Heading from "../common/Heading";
import upper1 from "../assets/gallery/upper1.jpg";
import upper2 from "../assets/gallery/upper2.png";
import upper3 from "../assets/gallery/upper3.jpg";
import upper4 from "../assets/gallery/upper4.jpg";
import lower1 from "../assets/gallery/lower1.jpg";
import lower2 from "../assets/gallery/lower2.jpg";
import lower3 from "../assets/gallery/lower3.jpg";

const Gallery = () => {
  const upperImages = [
    upper1,
    upper2,
    upper3,
    upper4,
    upper1,
    upper2,
    upper3,
    upper4,
  ];
  const lowerImages = [lower1, lower2, lower3];

  return (
    <section id="gallery" className=" w-full max-w-360 ">
      <header className="max-sm:px-6 flex flex-col gap-2">
        <h3 className="uppercase font-subheading max-sm:text-xs  tracking-[32%] max-sm:tracking-[16%] gradient-text text-center">
          Where Love, at Last, Comes into its Fullness
        </h3>
        <Heading className="font-heading text-center ">
          A Canvas of Occasions Crafted &nbsp;
          <span className="font-italicheading gradient-text">
            The Della Way
          </span>
        </Heading>
      </header>
      <main className="p-7 flex flex-col gap-7">
        <div className="upper flex gap-7 w-full overflow-x-scroll hide-scrollbar">
          {upperImages.map((image, i) => (
            <div
              className="bg-black w-[380px] h-72.5 transition-all duration-300 hover:w-142.5  shrink-0"
              key={i}
            >
              <img src={image} className="w-full h-full object-cover" alt="" />
            </div>
          ))}
        </div>
        <div className="lower flex gap-7 w-full overflow-x-scroll hide-scrollbar">
          {lowerImages.map((image, i) => (
            <div className="bg-black w-[570px] h-72.5 shrink-0" key={i}>
              <img src={image} className="w-full h-full object-cover" alt="" />
            </div>
          ))}
        </div>
      </main>
    </section>
  );
};

export default Gallery;
