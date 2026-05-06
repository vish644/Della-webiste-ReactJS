import React from "react";

const WhyChooseUs = () => {
  return (
    <div>
      <aside className=" min-h-screen flex items-center justify-center">
        <div className=" min-w-4xl w-full text-center space-y-6">
          <p className="font-normal text-sm uppercase font-subheading bg-[var(--primary-gradient)] gradient-text">
            So, Why Settle for the Ordinary ?
          </p>

          <div className="">
            <h2 className="font-normal text-5xl">Because Any venue Can Host</h2>
            <h2 className="font-normal text-5xl">
              only Della{" "}
              <span className="font-normal text-6xl bg-[var(--primary-gradient)] gradient-text font-italicheading">
                Can Transform
              </span>
            </h2>
          </div>

          <p className="font-light text-lg text-black/70 mt-3 font-subheading">
            Hosting is easy. Transforming takes vision, craft and an obsession
            with excellence three things Della has spent decades perfecting.
          </p>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
            <div>
              <h4 className="font-semibold text-2xl bg-[var(--primary-gradient)] gradient-text">
                The Sublime
              </h4>
              <p className="font-light text-sm">
                venues that architecture stages for living mythology
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-2xl bg-[var(--primary-gradient)] gradient-text">
                Flawless By Design
              </h4>
              <p className="font-light text-sm">
                2,000+ staff trained in the art of invisible excellence
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-2xl bg-[var(--primary-gradient)] gradient-text">
                All Honoured
              </h4>
              <p className="font-light text-sm">
                Suites ensuring every guest awakens to the same standard of
                luxury
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-2xl bg-[var(--primary-gradient)] gradient-text">
                Your Dream Ascends
              </h4>
              <p className="font-light text-sm">
                From concept to ceremony, every nuance orchestrated with
                precision
              </p>
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};

export default WhyChooseUs;
