import "./App.css";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./Pages/LandingPage/LandingPage";
import CoveragePage from "./Pages/Coverage/Coverage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/coverage" element={<CoveragePage />} />
    </Routes>
  );
}

export default App;
