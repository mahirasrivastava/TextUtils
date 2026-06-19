import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import React , { useState } from "react";
import Alert from "./components/Alert";


function App() {
  const[mode , setMode ] = useState("light");
 
 
    const[alert , setAlert] = useState(null);
    const showAlert = (message , type) =>
    {
      setAlert({
        msg: message , type : type
      })

      setTimeout(() => {
        setAlert(null)
      }, 1500);
    }

    if (mode === "dark") {
    document.body.style.backgroundColor = "#042743";
   
  } else {
    document.body.style.backgroundColor = "white";
  }

  


  return (
    <Router>
      <Navbar mode = {mode} setMode = {setMode} showAlert = {showAlert} />

      <Alert alert={alert}/>

      <div className="container my-3">
        <Routes>
          <Route
            path="/"
            element={<TextForm heading="Enter the text to analyse" showAlert = {showAlert} />}
          />

          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;