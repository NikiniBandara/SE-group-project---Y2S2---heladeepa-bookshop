import {useState} from "react";
import RequestOTP from "./RequestOTP.jsx";
import VerifyOTP from "./VerifyOTP.jsx";
import ResetPassword from "./ResetPassword.jsx";
import Success from "./Success.jsx";

const ForgotPasswordFlow = () => {
    const [step, setStep] = useState(1);

    const handleNext = () => setStep(step + 1);

    return (
        <>
            {step === 1 && <RequestOTP onNext={handleNext} />}
            {step === 2 && <VerifyOTP onNext={handleNext} />}
            {step === 3 && <ResetPassword  onNext={handleNext} /> }
            {step === 4 && <Success />}
        </>
    );
};

export default ForgotPasswordFlow;
