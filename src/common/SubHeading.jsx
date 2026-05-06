import React from "react";

const SubHeading = ({ text, className = "", style = {} }) => {
  return (
    <p
      className={`text-base xl:text-lg leading-relaxed ${className}`}
      style={style}   // ✅ THIS LINE IS IMPORTANT
    >
      {text}
    </p>
  );
};

export default SubHeading;