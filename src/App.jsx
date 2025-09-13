import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import UploadData from "./Pages/UploadData";
import Profile from "./Pages/Profile";
// import Insights from "./pages/Insights"; // placeholder
// import Settings from "./pages/Settings"; // placeholder


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/uploaddata" element={<UploadData />} /> 
         {/* <Route path="/insights" element={<Insights />} />
        <Route path="/settings" element={<Settings />} /> */}
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;
