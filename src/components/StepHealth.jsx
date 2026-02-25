function StepHealth({ next, prev, update }) {
  return (
    <>
      <h2>Health Details</h2>

      <select onChange={(e) => update({ bp: e.target.value })}>
        <option>High Blood Pressure?</option>
        <option>Yes</option>
        <option>No</option>
      </select>

      <select onChange={(e) => update({ diabetes: e.target.value })}>
        <option>Diabetes?</option>
        <option>Yes</option>
        <option>No</option>
      </select>

      <input placeholder="Weight (kg)" type="number"
        onChange={(e) => update({ weight: e.target.value })} />

      <input placeholder="Height (cm)" type="number"
        onChange={(e) => update({ height: e.target.value })} />

      <button onClick={prev}>Back</button>
      <button onClick={next}>Submit</button>
    </>
  );
}

export default StepHealth;