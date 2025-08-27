import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./component/Home";
import Navbar from "./component/Navbar";
import Single from "./component/Single";

const App = () => {
  const url = "http://www.omdbapi.com/?apikey=a1383fe6&";
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/single/:id" element={<Single />} />
      </Routes>
    </Router>
  );
};

export default App;
