function StepPersonal({ next, update }) {
  return (
    <>
      <h2>Personal Details</h2>

      <input placeholder="Age" type="number"
        onChange={(e) => update({ age: e.target.value })} />

      <select onChange={(e) => update({ gender: e.target.value })}>
        <option>Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input placeholder="City"
        onChange={(e) => update({ city: e.target.value })} />

      <input placeholder="Country"
        onChange={(e) => update({ country: e.target.value })} />

      <button onClick={next}>Next</button>
    </>
  );
}

export default StepPersonal;