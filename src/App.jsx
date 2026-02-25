import { useState } from "react";
import StepPersonal from "./components/StepPersonal";
import StepLifestyle from "./components/StepLifestyle";
import StepHealth from "./components/StepHealth";
import Result from "./components/Result";

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const updateData = (data) =>
    setFormData({ ...formData, ...data });

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      {step === 1 && <StepPersonal next={nextStep} update={updateData} />}
      {step === 2 && <StepLifestyle next={nextStep} prev={prevStep} update={updateData} />}
      {step === 3 && <StepHealth next={nextStep} prev={prevStep} update={updateData} />}
      {step === 4 && <Result data={formData} />}
    </div>
  );
}

export default App;