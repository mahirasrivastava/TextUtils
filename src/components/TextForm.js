
import React , { useState } from "react";




export default function TextForm(props) {
    const handleUpClick = ()=> 
    {
        console.log("UpperCase was Clicked");
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase" , "success");
    }

     const handleOnChange = (event)=> 
    {
        console.log("On Change");
        setText(event.target.value);
    }

    const handleLowClick = () =>
    {
        console.log("LowerCase was Clicked");
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase" , "success");

    }
    const handleClearClick = () =>
    {
        
        let newText = " ";
        setText(newText);

    }

    const handleClick = () =>
    {
        
       let msg = new SpeechSynthesisUtterance();
       msg.text = text;
       window.speechSynthesis.speak(msg);

    }

    const handleCopy = () =>
    {
        /*var text = document.getElementById("exampleFormControlTextarea1");
        text.select();
        text.setSelectionRange( 0 , 9999); */
        navigator.clipboard.writeText(text);
        props.showAlert("Text Copied" , "success");

    }

    const handleSpaces = () =>
    {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
    }

    const handleReplace = () =>
    {
         if (findText.trim() === "") {
    props.showAlert("Please enter text to find", "warning");
    return;
  }

  let newText = text.split(findText).join(replaceText);
  setText(newText);
  props.showAlert("Text replaced successfully", "success");
    }





    const [text , setText] = useState('');
    const [findText, setFindText] = useState('');
    const [replaceText, setReplaceText] = useState('');

    
  return (
    <> 
    
    <div className = "container">

   <h1 style ={{ color: props.mode ==="dark" ? "white" : "black"}}>{props.heading} </h1>
   <div className="mb-3">
  <label for="MyBox" class="form-label"> </label>
  <textarea className="form-control" value = {text} onChange = {handleOnChange} id="MyBox" rows="8"></textarea>
</div>
  <button className = "btn btn-primary mx-2" onClick={handleUpClick} >Convert to UpperCase </button>
   <button className = "btn btn-primary mx-2" onClick={handleLowClick} >Convert to LowerCase </button>
    <button className = "btn btn-primary mx-2 my-2 " onClick={handleClearClick} > Clear Text </button>
    <button className = "btn btn-primary mx-2 my-2 " onClick={handleClick} > Speak </button>
    <button className = "btn btn-primary mx-2 my-2 " onClick={handleCopy} > Copy </button>
    <button className = "btn btn-primary mx-2 my-2 " onClick={handleSpaces} > Remove Extra Spaces </button>
    <button className = "btn btn-primary mx-2 my-2 " onClick={handleReplace} > Find and Replace </button>
    <div className="my-3">
  <input
    type="text"
    className="form-control my-2"
    placeholder="Find text"
    value={findText}
    onChange={(e) => setFindText(e.target.value)}
  />

  <input
    type="text"
    className="form-control my-2"
    placeholder="Replace with"
    value={replaceText}
    onChange={(e) => setReplaceText(e.target.value)}
  />
</div>
    
    </div>
    <div className= "container my-3">
     <h2> Your text summary </h2>
     <p>  {text === "" ? 0 : text.split(" ").length} words , {text.length} characters</p>
     <p>  {text === "" ? 0 : 0.008 * text.split(" ").length} Minutes read </p>
     <h2>Preview</h2>
     <p>{text}</p>
    </div>
    </>
  )
}


