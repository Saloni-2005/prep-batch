import { useState, useRef } from "react";


const CORRECT_OTP = "1234";

export default function App() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [message, setMessage] = useState("");
  const inputsRef = useRef([]); 

  function handleChange(value, index) {
    // your code here
   
  }


  function handleKeyDown(e, index) {
    // your code here
 
  }



  return (
    <div className="card">
      <h1>🔐 Verify OTP</h1>
      <p className="info">Enter the 4-digit code sent to your phone</p>

      <div className="otp">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputsRef.current[index] = el)}
            className="otp-box"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
      </div>

      <button className="verify" >Verify</button>

      <p className="msg">{message}</p>

      <p className="hint">psst… the correct OTP is {CORRECT_OTP}</p>
    </div>
  );
}

