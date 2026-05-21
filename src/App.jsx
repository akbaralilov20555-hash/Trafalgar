import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Our";
import Check from "./pages/Check";
import Download from "./pages/Download";
import Our from "./pages/Our";

export default function App() {
  return (
    <React.Fragment>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/check" element={<Check />} />
        <Route path="/download" element={<Download />} />
        <Route path="/our" element={<Our />} />
      </Routes>

      <Footer />
    </React.Fragment>
  );
}
