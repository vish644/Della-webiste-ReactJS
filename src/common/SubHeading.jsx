import React from "react";

const SubHeading = ({ text, classname = "" }) => {
  return (
    <h2 className={`text-xl xl:text-2xl font-weight-500 ${classname}`}>
      {text}
    </h2>
  );
};

export default SubHeading;
