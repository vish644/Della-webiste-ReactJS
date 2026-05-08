import React, { useState } from "react";
import event1 from "../assets/event9.jpg";
import event7 from "../assets/event7.png";
import event8 from "../assets/event8.jpg";
import play from "../assets/play.png";
import bg from "../assets/sectionb5.jpg";
import video from "../assets/samplevideo.mp4";
import Heading from "../common/Heading";
import SubHeading from "../common/SubHeading";
const Testimonials = () => {
  const [videoSrc, setVideoSrc] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = (src) => {
    setVideoSrc(src);
    setIsOpen(true);
  };

  const closePopup = () => {
    setVideoSrc("");
    setIsOpen(false);
  };

  return (
    <div>
      {/* SECTION */}
      <section
        className="relative px-4 sm:px-6 md:px-10 lg:px-16 xl:px-33.75! py-10 md:py-16 xl:py-20!"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-70 z-10"></div>

        {/* <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-0">
      
          <div className="col-span-4 p-6 flex flex-col justify-center ">
            <Heading className="text-white mb-6">
              They Said{" "}
              <span className=" text-5xl gradient-text font-italicheading">
                Yes.
              </span>
             
              We Took Care of {" "}
              <span className="  text-5xl gradient-text font-italicheading">
                the Rest.
              </span>
            </Heading>

            <SubHeading
              className="text-white font-light"
              text="From the very first conversation to the last dance, those who celebrated with us share what it truly felt like."
              style={{ marginTop: "24px" }}
            />
          </div>

       
<div className="col-span-8 flex">
  <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full md:h-[420px] h-auto">

   
    <div
      onClick={() => openPopup(video)}
      className="group relative md:flex-[1] md:hover:flex-[3] flex-1 transition-all duration-500 overflow-hidden cursor-pointer h-[220px] md:h-full"
    >
      <img src={event1} className="w-full h-full object-cover" alt="" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      <div className="absolute inset-0 flex items-center justify-center">
        <img src={play} alt="" />
      </div>

      <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
        Rohan & Aditi
      </div>
    </div>

    <div
      onClick={() => openPopup(video)}
      className="group relative md:flex-[1] md:hover:flex-[3] flex-1 transition-all duration-500 overflow-hidden cursor-pointer h-[220px] md:h-full"
    >
      <img src={event7} className="w-full h-full object-cover" alt="" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      <div className="absolute inset-0 flex items-center justify-center">
        <img src={play} alt="" />
      </div>

      <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
        Rohan & Aditi
      </div>
    </div>


    <div
      onClick={() => openPopup(video)}
      className="group relative md:flex-[1] md:hover:flex-[3] flex-1 transition-all duration-500 overflow-hidden cursor-pointer h-[220px] md:h-full"
    >
      <img src={event8} className="w-full h-full object-cover" alt="" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      <div className="absolute inset-0 flex items-center justify-center">
        <img src={play} alt="" />
      </div>

      <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
        Arjun & Priya
      </div>
    </div>

  </div>
</div>
        </div> */}
        <div className="relative w-full z-20 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-0">
          {/* Left Content */}
          <div className="lg:col-span-4 p-6 flex flex-col justify-center">
            <h1 className="text-2xl xl:text-5xl font-medium xl:leading-16 font-heading text-white mb-6">
              They Said{" "}
              <span className="text-5xl gradient-text font-italicheading">
                Yes.
              </span>{" "}
              We Took Care of{" "}
              <span className="text-5xl gradient-text font-italicheading">
                the Rest.
              </span>
            </h1>

            <p className="text-base xl:text-lg leading-relaxed text-white font-light mt-6">
              From the very first conversation to the last dance, those who
              celebrated with us share what it truly felt like.
            </p>
          </div>

          {/* Right Gallery */}
          <div className="lg:col-span-8">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full h-auto md:h-[420px]">
              {/* Card 1 */}
              <div className="group relative flex-1 md:hover:flex-[3] transition-all duration-500 overflow-hidden cursor-pointer h-[220px] md:h-full">
                <img
                  className="w-full h-full object-cover"
                  alt=""
                  src="/src/assets/event9.jpg"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <img alt="" src="/src/assets/play.png" />
                </div>

                <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
                  Rohan & Aditi
                </div>
              </div>

              {/* Card 2 */}
              <div className="group relative flex-1 md:hover:flex-[3] transition-all duration-500 overflow-hidden cursor-pointer h-[220px] md:h-full">
                <img
                  className="w-full h-full object-cover"
                  alt=""
                  src="/src/assets/event7.png"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <img alt="" src="/src/assets/play.png" />
                </div>

                <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
                  Rohan & Aditi
                </div>
              </div>

              {/* Card 3 */}
              <div className="group relative flex-1 md:hover:flex-[3] transition-all duration-500 overflow-hidden cursor-pointer h-[220px] md:h-full">
                <img
                  className="w-full h-full object-cover"
                  alt=""
                  src="/src/assets/event8.jpg"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <img alt="" src="/src/assets/play.png" />
                </div>

                <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
                  Arjun & Priya
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isOpen && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[9999]">
          <video
            src={videoSrc}
            className="max-h-[80%] max-w-[90%]"
            controls
            autoPlay
          />

          <button
            onClick={closePopup}
            className="absolute top-10 right-10 text-white text-3xl"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default Testimonials;
