import { useState } from "react";
import RequestOTP from "./RequestOTP";
import VerifyOTP from "./VerifyOTP";
import ResetPassword from "./ResetPassword";
import Success from "./Success";

const ForgotPasswordFlow = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(''); // Store OTP

    return (
        <>
            {step === 1 && <RequestOTP onNext={(email) => { setEmail(email); setStep(2); }} />}
            {step === 2 && <VerifyOTP email={email} onNext={(otp) => { setOtp(otp); setStep(3); }} />}
            {step === 3 && <ResetPassword email={email} otp={otp} onNext={() => setStep(4)} />}
            {step === 4 && <Success />}
        </>
    );
};

export default ForgotPasswordFlow;
