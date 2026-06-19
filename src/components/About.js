import React, { useState } from 'react';

export default function About() {
  const [myStyle, setMyStyle] = useState({
    color: 'white',
    backgroundColor: 'black',
  });

  const [btnText, setBtnText] = useState("Enable Light Mode");

  const toggleStyle = () => {
    if (myStyle.color === 'white') {
      setMyStyle({
        color: 'black',
        backgroundColor: 'white',
      });
      setBtnText("Enable Dark Mode");
    } else {
      setMyStyle({
        color: 'white',
        backgroundColor: 'black',
      });
      setBtnText("Enable Light Mode");
    }
  };

  return (
    <div className="container my-3" style={myStyle}>
      <h2>About Us</h2>

      <div className="accordion" id="accordionExample">
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
            >
              Analyze Your Text
            </button>
          </h2>

          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
          >
            <div className="accordion-body" style={myStyle}>
              <strong>TextUtils</strong> lets you analyze your text quickly. You
              can count words, characters, estimate reading time, and perform
              various text transformations with ease.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
            >
              Free to Use
            </button>
          </h2>

          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body" style={myStyle}>
              TextUtils is completely free and allows users to easily convert
              text, remove extra spaces, and perform useful formatting
              operations with a single click.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
            >
              Browser Compatible
            </button>
          </h2>

          <div
            id="collapseThree"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body" style={myStyle}>
              Built using React and Bootstrap, TextUtils works smoothly across
              modern browsers and devices, providing a responsive and
              user-friendly experience.
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary my-3"
        onClick={toggleStyle}
      >
        {btnText}
      </button>
    </div>
  );
}