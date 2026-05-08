import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = ({ dependency }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // remove if you want instant scroll
    });
  }, [pathname, dependency]);

  return null;
};

export default ScrollToTop;
