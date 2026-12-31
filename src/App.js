
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import ScrollToTop from "./Components/ScrollToTop";
import "./App.css";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Homepage from "./Main/Homepage";
import About from "./Main/About";
import Contact from "./Main/Contact";
import OrderRequest from "./Main/OrderRequest";
import Feedback from "./Main/Feedback";

// Main Pages
import Curtains from "./Pages/Curtains";
import CurtainExplorer from "./Pages/CurtainExplorer";
import CurtainOrder from "./Pages/CurtainOrder";

import Wallpapers from "./Pages/Wallpapers";
import WallpaperDetails from "./Pages/WallpaperDetails";
import WallpaperCatalogue from "./Pages/WallpaperCatalogue";
import WallpaperQuotation from "./Pages/WallpaperQuotation";

import WallpaperAdminLogin from "./Pages/WallpaperAdminLogin";
import WallpaperAdmin from "./Pages/WallpaperAdmin";

import CeilingHangers from "./Pages/CeilingHangers";

import BlindsPage from "./Pages/BlindsPage";
import BlindDetailsPage from "./Pages/BlindDetailsPage";
import BlindsSection from "./Pages/BlindsSection";

import Flooring from "./Pages/Flooring";
import MosquitoMesh from "./Pages/MosquitoMesh";
import Partition from "./Pages/Partition";
import RomanBlinds from "./Pages/RomanBlinds";

// Subpages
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

        {/* HOME */}
        <Route path="/" element={<Homepage />} />

        {/* GENERAL PAGES */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orderrequest" element={<OrderRequest />} />
        <Route path="/Feedback" element={<Feedback />} />

        {/* CURTAINS */}
        <Route path="/Pages/Curtains" element={<Curtains />} />
        <Route
          path="/Pages/CurtainExplorer"
          element={<CurtainExplorer />}
        />
        <Route
          path="/Pages/CurtainOrder"
          element={<CurtainOrder />}
        />

        {/* WALLPAPERS */}
        <Route
          path="/Pages/Wallpapers"
          element={<Wallpapers />}
        />

        <Route
          path="/Pages/WallpaperDetails"
          element={<WallpaperDetails />}
        />

        <Route
          path="/Pages/WallpaperCatalogue"
          element={<WallpaperCatalogue />}
        />

        <Route
          path="/Pages/WallpaperQuotation"
          element={<WallpaperQuotation />}
        />

        {/* WALLPAPER ADMIN */}
        <Route
          path="/wallpapers/admin/login"
          element={<WallpaperAdminLogin />}
        />

        <Route
          path="/wallpapers/admin"
          element={<WallpaperAdmin />}
        />

        {/* OLD ADMIN URL SUPPORT */}
        <Route
          path="/Pages/WallpaperAdminLogin"
          element={<Navigate to="/wallpapers/admin/login" replace />}
        />

        <Route
          path="/Pages/WallpaperAdmin"
          element={<Navigate to="/wallpapers/admin" replace />}
        />

        {/* CEILING HANGERS */}
        <Route
          path="/Pages/CeilingHangers"
          element={<CeilingHangers />}
        />

        {/* BLINDS */}
        <Route
          path="/Pages/BlindsPage"
          element={<BlindsPage />}
        />

        <Route
          path="/BlindDetailsPage"
          element={<BlindDetailsPage />}
        />

        <Route
          path="/Pages/BlindsSection"
          element={<BlindsSection />}
        />

        {/* BLINDS PRICE CALCULATORS */}
        <Route
          path="/Subpages/RollerBlinds"
          element={<RollerBlinds />}
        />

        <Route
          path="/Subpages/ZebraBlinds"
          element={<ZebraBlinds />}
        />

        <Route
          path="/Subpages/WoodenBlinds"
          element={<WoodenBlinds />}
        />

        <Route
          path="/Subpages/VenetianBlinds"
          element={<VenetianBlinds />}
        />

        <Route
          path="/Subpages/HoneycombBlinds"
          element={<HoneycombBlinds />}
        />

        <Route
          path="/Pages/RomanBlinds"
          element={<RomanBlinds />}
        />

        {/* FLOORING */}
        <Route
          path="/Pages/Flooring"
          element={<Flooring />}
        />

        {/* MOSQUITO MESH */}
        <Route
          path="/Pages/MosquitoMesh"
          element={<MosquitoMesh />}
        />

        <Route
          path="/Subpages/MosquitoMeshpage/:productType"
          element={<MosquitoMeshpage />}
        />

        {/* PVC PARTITION */}
        <Route
          path="/Pages/Partition"
          element={<Partition />}
        />

        <Route
          path="/Subpages/PartitionCalculation"
          element={<PartitionCalculation />}
        />

        {/* FALLBACK */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      <Footer />

    </Router>
  );
}

export default App;
