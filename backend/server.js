import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Symptom suggestions
const symptomSuggestions = {
  stress: "Take a 10-min walk or practice deep breathing.",
  headache: "Drink water and rest in a dark room.",
  fatigue: "Try a short nap and eat something healthy.",
  nausea: "Sip ginger tea and rest."
};

app.post("/api/health", (req, res) => {
  console.log("REQ BODY:", req.body);

  const { age, weight, height, heartRate, conditions } = req.body;

  if (!age || !weight || !height || !heartRate) {
    return res.status(400).json({
      message: "Missing required fields",
    });
  }

  // Calculate BMI
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  // Prepare suggestions based on selected symptoms
  const suggestions = [];
  for (const symptom in conditions) {
    if (conditions[symptom]) {
      suggestions.push(symptomSuggestions[symptom]);
    }
  }

  res.json({
    message: "Health data received successfully",
    bmi: bmi.toFixed(2),
    suggestions: suggestions, // ✅ Send suggestions array
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
