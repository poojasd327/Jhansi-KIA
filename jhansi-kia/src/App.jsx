import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/topHeader";
import Footer from "./components/footer";
import ScrollToTop from "./components/ScrollTop";
import Location from './components/location';
import Preloader from "./components/preloader";
import Home from "./pages/home";
import Career from "./pages/career";
import Accessories from "./pages/accessories";
import Cars from "./pages/cars";
import Contact from "./pages/contact";

import Privacy from "./pages/privacy";
import Terms from "./pages/terms";
import Service from "./pages/service";
import EmiCalculator from "./pages/EmiCalculator";
import FloatingWidgets from "./components/FloatingWidgets";

// Import individual car detail components
import CarDetails1 from "./pages/CarDetails1";
import CarDetails2 from "./pages/CarDetails2";
import CarDetails3 from "./pages/CarDetails3";
import CarDetails4 from "./pages/CarDetails4";
import CarDetails5 from "./pages/CarDetails5";

const App = () => {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [routeLoading, setRouteLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isInitialLoading) return;
   
    setRouteLoading(true);
  }, [location.pathname, isInitialLoading]);

  useEffect(() => {
    if (routeLoading) {
      const t = setTimeout(() => setRouteLoading(false), 800);
      return () => clearTimeout(t);
    }
  }, [routeLoading]);

  return (
    <>
      {isInitialLoading && (
        <Preloader duration={1500} onComplete={() => setIsInitialLoading(false)} />
      )}
      {routeLoading && !isInitialLoading && (
        <Preloader duration={600} onComplete={() => setRouteLoading(false)} />
      )}

      <Header />
      <ScrollToTop />
      <main style={{ paddingTop: "0px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/career" element={<Career />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/service" element={<Service />} />
          <Route path="/emi-calculator" element={<EmiCalculator />} />
          <Route path="/locations" element={<Location />} />
          
        
          <Route path="/car/sonet" element={<CarDetails1 />} />
          <Route path="/car/seltos" element={<CarDetails2 />} />
          <Route path="/car/carens" element={<CarDetails3 />} />
          <Route path="/car/ev6" element={<CarDetails4 />} />
          <Route path="/car/syros" element={<CarDetails5 />} />
        
          <Route path="/car-details/:carName" element={<CarDetails1 />} />
        </Routes>
      </main>

      <Footer />
      <FloatingWidgets /> 
    </>
  );
};

export default App;