function Result({ data }) {
  const heightInMeters = data.height / 100;
  const bmi = (
    data.weight / (heightInMeters * heightInMeters)
  ).toFixed(1);

  // Temporary mock risk logic (frontend only)
  let riskScore = 0;

  if (data.age > 40) riskScore += 20;
  if (data.smoking === "Yes") riskScore += 20;
  if (data.bp === "Yes") riskScore += 20;
  if (data.activity === "Low") riskScore += 10;
  if (bmi > 25) riskScore += 10;

  let riskLevel = "Low";
  if (riskScore > 30) riskLevel = "Moderate";
  if (riskScore > 60) riskLevel = "High";

  return (
    <>
      <h2>Stroke Risk Result</h2>

      <p><strong>Age:</strong> {data.age}</p>
      <p><strong>City:</strong> {data.city}</p>
      <p><strong>Sleep:</strong> {data.sleep} hrs/day</p>
      <p><strong>BMI:</strong> {bmi}</p>

      <h3>Estimated Risk Level: {riskLevel}</h3>
      <p>Risk Score: {riskScore}%</p>

      <p style={{ color: "red", marginTop: "20px" }}>
        ⚠ This is not a medical diagnosis.
        Consult a healthcare professional.
      </p>
    </>
  );
}

export default Result;