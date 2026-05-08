import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import ScrollToTop from "./common/ScrollToTop";

function App() {
  return (
    <div className="flex flex-col items-center w-full ">
      <ScrollToTop />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
