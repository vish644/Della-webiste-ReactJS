import React from "react";

<<<<<<< Updated upstream
const Heading = ({ children, className = "" }) => {
  return (
    <h1 className={`text-2xl xl:text-5xl font-medium leading-16 font-heading ${className}`}>
      {children}
    </h1>
=======
const Heading = ({ children }) => {
  return (
    <h2 className="text-xl xl:text-2xl font-medium">
      {children}
    </h2>
>>>>>>> Stashed changes
  );
};

export default Heading;