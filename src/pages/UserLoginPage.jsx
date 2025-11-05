import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import InputField from "../components/InputField";

export default function UserLoginForm() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const sendOtp = async () => {
    if (!mobileNumber) return toast.error("Enter mobile number");
    try {
      setLoading(true);
      await axiosInstance.post("/auth/send-otp", { mobileNumber });
      toast.success("OTP sent successfully");
      setOtpSent(true);
    } catch (e) {
      toast.error(e.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp) return toast.error("Enter OTP");
    try {
      setLoading(true);
      const res = await axiosInstance.post("/auth/login", { mobileNumber, otp });
      const { sessionToken, userId, username, mobileNumber: num, role } = res.data;
      localStorage.setItem("sessionToken", sessionToken);
      localStorage.setItem("userId", userId);
      localStorage.setItem("username", username);
      localStorage.setItem("mobileNumber", num);
      localStorage.setItem("role", role);
      toast.success("Login successful");
      navigate("/dashboard");
    } catch (e) {
      toast.error(e.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* 🧭 Input fields */}
      <InputField
        label="Mobile Number"
        value={mobileNumber}
        onChange={(e) => setMobileNumber(e.target.value)}
        placeholder="Enter your phone number"
      />

      {otpSent && (
        <InputField
          label="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP"
        />
      )}

      {/* 🔘 Login Button */}
      <button
        onClick={otpSent ? verifyOtp : sendOtp}
        disabled={loading}
        className={`w-full py-3 font-semibold rounded-lg transition-all duration-200 shadow-md ${
          loading
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-red-500 hover:bg-red-600"
        }`}
      >
        {loading ? "Processing..." : otpSent ? "Verify OTP" : "Send OTP"}
      </button>

      {/* 🔗 Sign Up Redirect */}
      <p className="text-center text-gray-400 text-sm mt-3">
        Don’t have an account?{" "}
        <Link
          to="/signup"
          className="text-red-400 hover:text-red-300 font-semibold transition-all duration-200"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
