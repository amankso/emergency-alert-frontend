import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";

export default function PoliceLoginForm() {
  const [username, setUsername] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [sessionToken, setSessionToken] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 🔹 Step 1: Verify police credentials and send OTP
 const handleSendOtp = async () => {
  if (!username || !mobileNumber || !sessionToken)
    return toast.error("All fields are required");

  try {
    setLoading(true);
    const res = await axiosInstance.post("/auth/verify-police", {
      username,
      mobileNumber,
      sessionToken,
    });
    toast.success(res.data.message || "OTP sent successfully");
    setOtpSent(true);
  } catch (error) {
    const msg = error.response?.data?.message || "Error verifying police credentials";
    toast.error(msg);
    console.error("verify-police error:", msg);
  } finally {
    setLoading(false);
  }
};


  // 🔹 Step 2: Verify OTP and log in
 const handleVerifyOtp = async () => {
  if (!otp) return toast.error("Enter OTP");

  try {
    setLoading(true);
    const res = await axiosInstance.post("/auth/login", {
      mobileNumber,
      otp,
      role: "POLICE_OFFICIAL",
    });

    const { sessionToken, userId, username, mobile, role } = res.data;

    localStorage.setItem("sessionToken", sessionToken);
    localStorage.setItem("userId", userId);
    localStorage.setItem("username", username);
    localStorage.setItem("mobileNumber", mobile);
    localStorage.setItem("role", role);

    toast.success("Police login successful");
    navigate("/admin-dashboard");
  } catch (error) {
    const msg = error.response?.data?.message || "Invalid OTP or session";
    toast.error(msg);
    console.error("verify-otp error:", msg);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="space-y-4">
      <InputField
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter your name"
      />
      <InputField
        label="Mobile Number"
        value={mobileNumber}
        onChange={(e) => setMobileNumber(e.target.value)}
        placeholder="Enter your phone number"
      />
      <InputField
        label="Session Token"
        value={sessionToken}
        onChange={(e) => setSessionToken(e.target.value)}
        placeholder="Enter your session token"
      />

      {otpSent && (
        <InputField
          label="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter the OTP received on your phone"
        />
      )}

      <button
        onClick={otpSent ? handleVerifyOtp : handleSendOtp}
        disabled={loading}
        className={`w-full py-3 font-semibold rounded-lg transition-all duration-200 ${
          loading
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-red-500 hover:bg-red-600"
        }`}
      >
        {loading
          ? "Processing..."
          : otpSent
          ? "Verify OTP"
          : "Send OTP"}
      </button>
    </div>
  );
}
