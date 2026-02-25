import { useState } from "react";

function StepLifestyle({ next, prev, update }) {
  const [smoking, setSmoking] = useState("");

  return (
    <>
      <h2>Lifestyle</h2>

      <input
        type="number"
        placeholder="Sleep hours per day"
        onChange={(e) => update({ sleep: e.target.value })}
      />

      <select
        onChange={(e) => {
          setSmoking(e.target.value);
          update({ smoking: e.target.value });
        }}
      >
        <option value="">Do you smoke?</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      {smoking === "Yes" && (
        <input
          type="number"
          placeholder="Cigarettes per day"
          onChange={(e) => update({ cigarettes: e.target.value })}
        />
      )}

      <select onChange={(e) => update({ activity: e.target.value })}>
        <option value="">Physical Activity</option>
        <option value="Low">Low</option>
        <option value="Moderate">Moderate</option>
        <option value="High">High</option>
      </select>

      <button onClick={prev}>Back</button>
      <button onClick={next}>Next</button>
    </>
  );
}

export default StepLifestyle;