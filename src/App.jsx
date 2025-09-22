import React from "react";
import {BrowserRouter as Router, Route, Routes } from "react-router-dom";
import PolicyList from "./components/PolicyList.jsx";
import PolicyComparison from "./components/PolicyComparison.jsx";

import "./App.css";
import Login from "./components/Login.jsx";

function App() {



  return <>
   <Router>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/policies" element={<PolicyList />} />
      <Route path="/compare" element={<PolicyComparison />} />
    </Routes>
  </Router> 


   
  
  
  </>;
}

export default App;
