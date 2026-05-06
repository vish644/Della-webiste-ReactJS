import React from "react";
import ScrollCounter from "../common/ScrollCounter";
import PlanWeddingForm from "../common/PlanWeddingForm";

const Count = () => {
  const ScrollCount = [
    {
      title: "LUXUAYRY ROOMS",
      count: 300,
      sign: "+",
    },
    {
      title: "SATISFACTION",
      count: 100,
      sign: "%",
    },
    {
      title: "WEDDING VENUES",
      count: 20,
      sign: "+",
    },
  ];

  return (
    <section className="w-full flex flex-col md:flex-row gap-10 md:gap-0 items-center justify-around bg-linear-to-r from-[#F6C87C]/10 to-transparent max-w-360 max-auto py-10">
      {ScrollCount.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center gap-3 md:gap-5 gradient-text"
        >
          <div className="flex items-center font-semibold text-6xl font-heading">
            <ScrollCounter end={item.count} duration={2000} />{" "}
            <span>{item.sign}</span>
          </div>
          <p className="text-2xl font-subheading tracking-widest">
            {item.title}
          </p>
        </div>
      ))}
    </section>
  );
};

export default Count;
