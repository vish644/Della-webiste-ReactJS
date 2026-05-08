import img from "../src/assets/della-wedding-new-logo-black.png";
const Footer = () => {
  const firstLinks = [
    {
      name: "Home",
      route: "#home",
    },
    {
      name: "Who We Are",
      route: "#whoweare",
    },
    {
      name: "Venues",
      route: "#venues",
    },
  ];

  const secondLinks = [
    {
      name: "Gallery",
      route: "#gallery",
    },
    {
      name: "Testimonials",
      route: "#testimonials",
    },
    {
      name: "Why Choose Us",
      route: "#whychooseus",
    },
  ];

  return (
    <div className="bg-black w-full">
      <div className="bg-black text-white py-8 sm:py-16 px-10 w-full space-y-10 max-w-360 mx-auto">
        <aside className="w-full grid grid-cols-7 max-xl:grid-rows-2 max-xl:grid-cols-4 max-sm:grid-cols-1 max-sm:gap-4 justify-between items-center  px-4 sm:px-8 lg:px-10 py-8 text-center">
          {/* Logo */}
          <div className="col-span-1 max-xl:row-span-2 flex justify-center md:justify-start shrink-0">
            <img
              src={img}
              alt="Della Weddings Logo"
              className="w-20 sm:w-24 xl:w-28 h-auto"
            />
          </div>

          {/* First Links */}
          {firstLinks.map((data, index) => (
            <a href="data.route" key={index} className=" max-xl:row-span-1">
              <h4 className="font-bold text-sm text-center md:text-left  sm:text-base md:text-lg lg:text-xl text-nowrap overflow-hidden text-ellipsis cursor-pointer font-footer hover:opacity-80 transition">
                {data.name}
              </h4>
            </a>
          ))}
          {/* Second Links */}
          {secondLinks.map((data, index) => (
            <a href="data.route" key={index} className=" max-xl:row-span-1">
              <h4 className="font-bold text-sm text-center md:text-left sm:text-base md:text-lg lg:text-xl text-nowrap overflow-hidden text-ellipsis cursor-pointer font-footer hover:opacity-80 transition">
                {data.name}
              </h4>
            </a>
          ))}
        </aside>

        <hr className="my-6 border-gray-700 mx-4 sm:mx-10" />

        <div className="text-center text-xs sm:text-sm font-normal  pt-10 px-4 font-footer-small space-y-2">
          <p>2026 Della Group. All Right Reserved.</p>
          <p>
            Thoughtfully Curated & Marketed By{" "}
            <span className="font-bold text-sm font-footer-small">
              Osumare{" "}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
