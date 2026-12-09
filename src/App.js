
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./Components/ScrollToTop";

import "./App.css";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Homepage from "./Main/Homepage";
import About from "./Main/About";
import Contact from "./Main/Contact";
import OrderRequest from "./Main/OrderRequest";
import Feedback from "./Main/Feedback";

import Curtains from "./Pages/Curtains";
import CurtainExplorer from "./Pages/CurtainExplorer";
import CurtainOrder from "./Pages/CurtainOrder";
import Wallpapers from "./Pages/Wallpapers";
import WallpaperDetails from "./Pages/WallpaperDetails";
import CeilingHangers from "./Pages/CeilingHangers";
import BlindsPage from "./Pages/BlindsPage";
import BlindDetailsPage from "./Pages/BlindDetailsPage";
import BlindsSection from "./Pages/BlindsSection";
import Flooring from "./Pages/Flooring";
import MosquitoMesh from "./Pages/MosquitoMesh";
import Partition from "./Pages/Partition";
import RomanBlinds from "./Pages/RomanBlinds";

import RollerBlinds from "./Subpages/RollerBlinds";
import ZebraBlinds from "./Subpages/ZebraBlinds";
import WoodenBlinds from "./Subpages/WoodenBlinds";
import VenetianBlinds from "./Subpages/VenetianBlinds";
import HoneycombBlinds from "./Subpages/HoneycombBlinds";
import MosquitoMeshpage from "./Subpages/MosquitoMeshpage";
import PartitionCalculation from "./Subpages/PartitionCalculation";

function App() {
  return (
    <Router>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Homepage />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orderrequest" element={<OrderRequest />} />
        <Route path="/Feedback" element={<Feedback />} />

        <Route path="/Pages/Curtains" element={<Curtains />} />
        <Route path="/Pages/CurtainExplorer" element={<CurtainExplorer />} />
        <Route path="/Pages/CurtainOrder" element={<CurtainOrder />} />

        <Route path="/Pages/Wallpapers" element={<Wallpapers />} />
        <Route path="/Pages/WallpaperDetails" element={<WallpaperDetails />} />

        <Route path="/Pages/CeilingHangers" element={<CeilingHangers />} />

        <Route path="/Pages/BlindsPage" element={<BlindsPage />} />
        <Route path="/BlindDetailsPage" element={<BlindDetailsPage />} />
        <Route path="/Pages/BlindsSection" element={<BlindsSection />} />

        <Route path="/Pages/Flooring" element={<Flooring />} />

        <Route path="/Pages/MosquitoMesh" element={<MosquitoMesh />} />

        {/* Mosquito Mesh Product Calculation Pages */}
        <Route
          path="/Subpages/MosquitoMeshpage/:productType"
          element={<MosquitoMeshpage />}
        />

        <Route path="/Pages/Partition" element={<Partition />} />
        <Route path="/Pages/RomanBlinds" element={<RomanBlinds />} />

        <Route path="/Subpages/RollerBlinds" element={<RollerBlinds />} />
        <Route path="/Subpages/ZebraBlinds" element={<ZebraBlinds />} />
        <Route path="/Subpages/WoodenBlinds" element={<WoodenBlinds />} />
        <Route path="/Subpages/VenetianBlinds" element={<VenetianBlinds />} />
        <Route path="/Subpages/HoneycombBlinds" element={<HoneycombBlinds />} />
        <Route path="/Subpages/PartitionCalculation" element={<PartitionCalculation />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
