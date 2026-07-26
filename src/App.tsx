import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { GateCal } from "./pages/GateCal";
import { NumSystemCal } from "./pages/NumSystemCal";
import { Box } from "@mui/material";
import Footer from "./components/Footer";
import { TruthTable } from "./pages/TruthTable";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Box
        sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <Navbar />
        <Box sx={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/gatecal" element={<GateCal />} />
            <Route path="/numsystemcal" element={<NumSystemCal />} />
            <Route path="/truthtables" element={<TruthTable />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </BrowserRouter>
  );
}

export default App;
