import React, { useState } from "react";
import "./App.css";

function App() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [symptom1, setSymptom1] = useState(false);
  const [symptom2, setSymptom2] = useState(false);
  const [symptom3, setSymptom3] = useState(false);
  const [symptom4, setSymptom4] = useState(false);
  const [bmi, setBmi] = useState(null);
  const [suggestion, setSuggestion] = useState("");
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    let advice = "";
    let bmiCategory = "";

    // 🔥 BMI Category Logic
    if (bmiValue < 18.5) {
      bmiCategory = "Underweight";
      advice +=
        "You are underweight. Try increasing nutritious food intake and strength training. ";
    } 
    else if (bmiValue >= 18.5 && bmiValue < 25) {
      bmiCategory = "Healthy";
      advice +=
        "Great! Your BMI is healthy. Maintain balanced diet and regular exercise. ";
    } 
    else if (bmiValue >= 25 && bmiValue < 30) {
      bmiCategory = "Overweight";
      advice +=
        "You are slightly overweight. Consider regular workouts and reduce processed foods. ";
    } 
    else {
      bmiCategory = "Obese";
      advice +=
        "Your BMI indicates obesity. Please consult a healthcare professional and start a structured fitness plan. ";
    }

    // 🔥 Symptom Logic
    if (symptom1 || symptom2 || symptom3 || symptom4) {
      advice += "Additionally, ";

      if (symptom1) advice += "Get enough rest and stay hydrated. ";
      if (symptom2) advice += "Practice breathing exercises daily. ";
      if (symptom3) advice += "Do light stretching for joint flexibility. ";
      if (symptom4) advice += "Avoid heavy meals and monitor chest discomfort. ";
    }

    setCategory(bmiCategory);
    setSuggestion(advice);
  };

  return (
    <div className="container">
      <div className="left">
        <div className="form-card">
          <h2>Health Analyzer</h2>
          <p className="subtitle">
            "Take care of your body. It's the only place you have to live."
          </p>

          <div className="input-group">
            <label>Age</label>
            <input
              type="number"
              placeholder="Enter age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Height (cm)</label>
            <input
              type="number"
              placeholder="Enter height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              placeholder="Enter weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className="symptoms">
            <label>
              <input
                type="checkbox"
                checked={symptom1}
                onChange={() => setSymptom1(!symptom1)}
              />
              Fatigue
            </label>

            <label>
              <input
                type="checkbox"
                checked={symptom2}
                onChange={() => setSymptom2(!symptom2)}
              />
              Shortness of Breath
            </label>

            <label>
              <input
                type="checkbox"
                checked={symptom3}
                onChange={() => setSymptom3(!symptom3)}
              />
              Joint Pain
            </label>

            <label>
              <input
                type="checkbox"
                checked={symptom4}
                onChange={() => setSymptom4(!symptom4)}
              />
              Chest Discomfort
            </label>
          </div>

          <button onClick={calculateBMI}>Check BMI</button>

          {bmi && (
            <div className="result">
              <h3>Your BMI: {bmi}</h3>
              <h4>Category: {category}</h4>
              <p className="advice">{suggestion}</p>
            </div>
          )}
        </div>
      </div>

      <div className="right">
        <div className="overlay">
          <h1>Stay Fit 💚</h1>
          <p>Healthy body, peaceful mind.</p>
        </div>
      </div>
    </div>
  );
}

export default App;