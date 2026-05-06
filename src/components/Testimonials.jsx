import React, { useState } from "react";
import event1 from "../assets/event9.jpg"
import event7 from "../assets/event7.png"
import event8 from "../assets/event8.jpg"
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
        className="relative"
        style={{
          padding: "80px 135px",
          backgroundImage: "url('assets/sectionb5.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-70 z-10"></div>

        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT CONTENT */}
          <div className="col-span-4 p-6">
            <h1 className="text-5xl md:text-6xl font-serif mb-4 text-white">
              They Said YES. We Took Care of the Rest.
            </h1>

            <p className="text-gray-300 text-sm leading-relaxed mb-8">
              From the very first conversation to the last dance, those who
              celebrated with us share what it truly felt like.
            </p>

            <button className="bg-black border-r-2 border-b-2 border-yellow-400 text-yellow-400 px-6 py-2 hover:bg-yellow-400 hover:text-black transition">
              Plan My Wedding →
            </button>
          </div>

          {/* RIGHT GALLERY */}
          <div className="col-span-8 flex">
            <div className="flex gap-6 w-full h-[420px]">
              
              {/* CARD 1 */}
              <div
                onClick={() => openPopup("assets/samplevideo.mp4")}
                className="group relative flex-[1] hover:flex-[3] transition-all duration-500 overflow-hidden cursor-pointer"
              >
                <img
                  src={event1}
                  className="w-full h-full object-cover"
                  alt=""
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <img src="assets/play.png" className="w-14 h-14" alt="" />
                </div>

                <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
                  Rohan & Aditi
                </div>
              </div>

              {/* CARD 2 */}
              <div
                onClick={() => openPopup("assets/samplevideo.mp4")}
                className="group relative flex-[1] hover:flex-[3] transition-all duration-500 overflow-hidden cursor-pointer"
              >
                <img
                  src={event7}
                  className="w-full h-full object-cover"
                  alt=""
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <img src="assets/play.png" className="w-14 h-14" alt="" />
                </div>

                <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
                  Rohan & Aditi
                </div>
              </div>

              {/* CARD 3 */}
              <div
                onClick={() => openPopup("assets/samplevideo.mp4")}
                className="group relative flex-[1] hover:flex-[3] transition-all duration-500 overflow-hidden cursor-pointer"
              >
                <img
                  src={event8}
                  className="w-full h-full object-cover"
                  alt=""
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <img src="assets/play.png" className="w-14 h-14" alt="" />
                </div>

                <div className="absolute bottom-5 left-5 text-white text-sm font-semibold">
                  Arjun & Priya
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPUP VIDEO */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[9999]">
          <video
            src={videoSrc}
            className="max-h-[80%] max-w-[90%]"
            controls
            autoPlay
          ></video>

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

export default Testimonials
