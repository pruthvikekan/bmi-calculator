import React, { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("0");
  const [height, setHeight] = useState("0");
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  // Calculate BMI
  let calcBmi = (e) => {
    e.preventDefault(); // stop form from reloading

    if (weight === 0 || height === 0) {
      alert("Please enter valid height and weight");
    } else {
      let bmiValue = (weight / (height * height)) * 703; // 703 for inches/lbs
      let finalBmi = bmiValue.toFixed(1);
      setBmi(finalBmi);

      // set message only once here
      if (finalBmi < 25) {
        setMessage("You are underweight");
      } else if (finalBmi >= 25 && finalBmi < 30) {
        setMessage("You are a healthy weight");
      } else {
        setMessage("You are overweight");
      }
    }
  };

  // reload
  let reload = () => {
    window.location.reload();
  };

  return (
    <div className="App">
      <div className="Container">
        <h3>BMI Calculator</h3>
        <form onSubmit={calcBmi}>
          <div>
            <label>Weight (lbs)</label>
            <input
              type="number"
              placeholder="Enter weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div>
            <label>Height (inches)</label>
            <input
              type="number"
              placeholder="Enter height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div>
            <button className="btn" type="submit">
              Submit
            </button>
            <button
              className="btn btn-outline"
              type="button"
              onClick={reload}
            >
              Reload
            </button>
          </div>
          <div className="center">
            <h2>Your BMI is: {bmi}</h2>
            <h2>{message}</h2>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
