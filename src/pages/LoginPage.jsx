import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function LoginPage() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    if (!mobileNumber) {
      alert("Please enter mobile number");
      return;
    }

    try {
      setLoading(true);
      await axiosInstance.post("/auth/send-otp", { mobileNumber });
      setOtpSent(true);
      alert("OTP sent to your registered number");
    } catch (error) {
      alert(error.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) {
      alert("Enter OTP");
      return;
    }

    try {
      setLoading(true);
      const response = await axiosInstance.post("/auth/login", {
        mobileNumber,
        otp,
      });
     localStorage.setItem("userData", JSON.stringify(response.data));
     localStorage.setItem("authToken", response.data.sessionToken);
      alert("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700 text-white p-6">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="text-3xl font-bold mb-2">🚨 Emergency Alert</div>
          <p className="text-gray-400 text-sm">
            Secure login to continue sending alerts
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Mobile Number
            </label>
            <input
              type="text"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-red-500 focus:outline-none"
              placeholder="Enter your registered number"
            />
          </div>

          {otpSent && (
            <div>
              <label className="block text-sm font-medium text-gray-300">
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full mt-1 p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-red-500 focus:outline-none"
                placeholder="Enter 6-digit OTP"
              />
            </div>
          )}

          <button
            onClick={otpSent ? handleVerifyOtp : handleSendOtp}
            className={`w-full py-3 mt-2 font-semibold rounded-lg transition-all duration-200 ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600"
            }`}
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : otpSent
              ? "Verify OTP"
              : "Send OTP"}
          </button>
        </div>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-red-400 hover:text-red-300 font-semibold"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
