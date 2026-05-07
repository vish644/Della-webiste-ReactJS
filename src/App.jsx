import { Outlet } from "react-router-dom";
import Footer from "./Footer";

function App() {
  return (
    <div className="flex flex-col items-center w-full ">
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
