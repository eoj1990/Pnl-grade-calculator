import { useState } from "react";

export default function GradeCalculator() { const [inputs, setInputs] = useState({ foodCostDelta: "", operatingCostDelta: "", prAccuracyNonTipped: "", prAccuracyTipped: "", overtimeHours: "", });

const [totalPoints, setTotalPoints] = useState(null); const [grade, setGrade] = useState("");

const handleChange = (e) => { setInputs({ ...inputs, [e.target.name]: e.target.value }); };

const calculatePoints = () => { let points = 0;

const food = parseFloat(inputs.foodCostDelta);
if (food <= -0.3) points += 13;
else if (food <= -0.1) points += 9;
else if (food <= 0.3) points += 5;
else if (food <= 0.7) points += 2;
else points += 0;

const op = parseFloat(inputs.operatingCostDelta);
if (op <= -0.3) points += 13;
else if (op <= -0.1) points += 9;
else if (op <= 0.3) points += 5;
else if (op <= 0.7) points += 2;
else points += 0;

const prNonTipped = parseFloat(inputs.prAccuracyNonTipped);
if (prNonTipped >= 95) points += 9;
else if (prNonTipped >= 90) points += 4;
else points += 0;

const prTipped = parseFloat(inputs.prAccuracyTipped);
if (prTipped >= 95) points += 9;
else if (prTipped >= 90) points += 4;
else points += 0;

const ot = parseFloat(inputs.overtimeHours);
if (ot <= 49.9) points += 13;
else if (ot <= 79.9) points += 9;
else if (ot <= 129.9) points += 4;
else points += 0;

setTotalPoints(points);
if (points >= 53) setGrade("A");
else if (points >= 43) setGrade("B");
else if (points >= 33) setGrade("C");
else if (points >= 20) setGrade("D");
else setGrade("F");

};

return ( <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}> <h2>P&L Grade Calculator</h2> {[ { label: "Food Cost +/- Target (%)", name: "foodCostDelta" }, { label: "Operating Cost +/- Target (%)", name: "operatingCostDelta" }, { label: "PR Accuracy Non-Tipped (%)", name: "prAccuracyNonTipped" }, { label: "PR Accuracy Tipped (%)", name: "prAccuracyTipped" }, { label: "Overtime Hours (PTD)", name: "overtimeHours" }, ].map(({ label, name }) => ( <div key={name} style={{ marginBottom: 12 }}> <label>{label}</label> <input type="number" step="any" name={name} value={inputs[name]} onChange={handleChange} style={{ width: "100%", padding: 8, marginTop: 4 }} /> </div> ))} <button onClick={calculatePoints} style={{ padding: 10, marginTop: 10 }}> Calculate Grade </button>

{totalPoints !== null && (
    <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc" }}>
          <p><strong>Total Points:</strong> {totalPoints}</p>
                <p><strong>Projected Grade:</strong> {grade}</p>
                    </div>
                      )}
                      </div>

                      ); }

                      