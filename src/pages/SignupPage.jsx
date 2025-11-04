import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerateOtp = async () => {
    if (!username || !mobileNumber) {
      alert("Enter username and mobile number");
      return;
    }

    try {
      setLoading(true);
      await axiosInstance.post("/auth/register", { username, mobileNumber });
      setOtpSent(true);
      alert("OTP sent to your number");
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
      const res = await axiosInstance.post("/auth/verify-otp", {
        username,
        mobileNumber,
        otp,
      });

      // ✅ Save all user details
      const { token, userId, username: name, mobileNumber: number } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("userId", userId);
      localStorage.setItem("username", name);
      localStorage.setItem("mobileNumber", number);

      alert("Signup successful!");
      navigate("/dashboard"); // redirect to dashboard directly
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
            Register to send emergency alerts to your saved contacts
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-red-500 focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">
              Mobile Number
            </label>
            <input
              type="text"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-red-500 focus:outline-none"
              placeholder="Enter your phone number"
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
                placeholder="Enter OTP"
              />
            </div>
          )}

          <button
            onClick={otpSent ? handleVerifyOtp : handleGenerateOtp}
            disabled={loading}
            className={`w-full py-3 mt-2 font-semibold rounded-lg transition-all duration-200 ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {loading
              ? "Processing..."
              : otpSent
              ? "Verify OTP"
              : "Generate OTP"}
          </button>
        </div>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-red-400 hover:text-red-300 font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
