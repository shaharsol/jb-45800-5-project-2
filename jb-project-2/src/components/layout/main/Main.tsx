import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../home/Home";
import Reports from "../reports/Reports";
import Recommendations from "../recommendations/Recommendations";
import About from "../about/About";
import NotFound from "../not-found/NotFound";

function Main() {
  return (
    <div>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Navigate to={"/home"} />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </div>
  );
}

export default Main;
