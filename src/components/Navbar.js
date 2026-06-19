import React from 'react';
import { Link } from "react-router-dom";





export default function Navbar(props) {
    const toggleMode = ()=> 
    {
        if(props.mode === "light")
          {
            props.setMode("dark");
            props.showAlert("Dark Mode has been enabled" , "success");

          }
          else{
            props.setMode("light");
          }
        
    }


  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          TextUtils
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            
            <li className="nav-item">
              <a className="nav-link active" href="/">
                Home
              </a>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>
          </ul>
          <button className="btn btn-primary" onClick={toggleMode} > {props.mode === "light" ? "Enable Dark Mode" : "Enable Light Mode"} </button>
        </div>
      </div>
    </nav>
  );
}