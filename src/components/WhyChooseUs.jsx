import React from "react";
import SubHeading from "../common/SubHeading";

const WhyChooseUs = () => {
  return (
    <div className="max-w-360 max-auto  px-10  mb-20" id="whychooseus">
      <aside className=" flex items-center justify-center w-full">
        <div className="text-center space-y-6  w-full">
          <SubHeading
            text={"So, Why Settle for the Ordinary ?"}
            className={
              "font-normal text-xs sm:text-sm uppercase font-subheading bg-[var(--primary-gradient)] gradient-text tracking-widest"
            }
          />
          <div className="space-y-3 sm:space-y-4 md:space-y-5">
            <h2 className="font-normal text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
              Because Any venue Can Host.
            </h2>

            <h2 className="font-normal text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
              Only Della{" "}
              <span className="font-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl bg-[var(--primary-gradient)] gradient-text font-italicheading">
                Can Transform.
              </span>
            </h2>
          </div>

          {/* ✅ FIXED WIDTH + CENTER */}

          <SubHeading
            text={
              "   Hosting is easy. Transforming takes vision, craft and an obsessionwith excellence—three things Della has spent decades perfecting."
            }
            className={
              "font-light text-sm sm:text-base md:text-lg text-black/70 font-subheading mx-auto leading-relaxed"
            }
          />
          {/* ✅ BETTER GRID SPACING */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-16 mt-6">
            <div>
              <h4 className="font-semibold text-lg sm:text-xl md:text-2xl bg-[var(--primary-gradient)] gradient-text font-heading">
                The Sublime
              </h4>
              <p className="font-light text-xs sm:text-sm font-subheading text-black/70 mt-2">
                Venues that transcend architecture stages for living mythology.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg sm:text-xl md:text-2xl bg-[var(--primary-gradient)] gradient-text font-heading">
                Flawless By Design
              </h4>
              <p className="font-light text-xs sm:text-sm font-subheading text-black/70 mt-2">
                2,000+ staff trained in the art of invisible excellence.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg sm:text-xl md:text-2xl bg-[var(--primary-gradient)] gradient-text font-heading">
                All Honoured
              </h4>
              <p className="font-light text-xs sm:text-sm font-subheading text-black/70 mt-2">
                Suites ensuring every guest awakens to the same standard of
                luxury.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg sm:text-xl md:text-2xl bg-[var(--primary-gradient)] gradient-text font-heading">
                Your Dream Ascends
              </h4>
              <p className="font-light text-xs sm:text-sm font-subheading text-black/70 mt-2">
                From concept to ceremony, every nuance orchestrated with
                precision.
              </p>
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};

export default WhyChooseUs;
