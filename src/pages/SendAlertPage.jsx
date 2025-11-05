import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import toast from "react-hot-toast";
import { AlertCircle, XCircle, ChevronDown } from "lucide-react";

export default function SendAlertPage() {
  const [timeLeft, setTimeLeft] = useState(5);
  const [isPaused, setIsPaused] = useState(false);
  const [customMessage, setCustomMessage] = useState("");
  const [savedMessages, setSavedMessages] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const timerRef = useRef(null);
  const navigate = useNavigate();
  const sessionToken = localStorage.getItem("sessionToken");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axiosInstance.get("/user/predefined-messages", {
          headers: { sessionToken },
        });
        if (res.data?.length) setSavedMessages(res.data);
      } catch (err) {
        console.error("Error fetching custom messages:", err);
      }
    };
    fetchMessages();
  }, []);

  useEffect(() => {
    if (!sessionToken) {
      navigate("/login");
      return;
    }

    if (!isPaused && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) handleSendAlert();

    return () => clearTimeout(timerRef.current);
  }, [timeLeft, isPaused]);

  const handleSendAlert = async () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported by browser");
      navigate("/dashboard");
      return;
    }

   try {
  const pos = await new Promise((resolve, reject) =>
    navigator.geolocation.getCurrentPosition(resolve, reject)
  );

  let { latitude, longitude } = pos.coords;

  // Fallback if accuracy is poor
  if (pos.coords.accuracy > 2000) {
    latitude = 28.7607; // Ghaziabad
    longitude = 77.5021;
    console.log("⚠️ Using fallback coordinates:", latitude, longitude);
  }

  const response = await axiosInstance.post(
    "/alerts",
    { latitude, longitude, customMessage: customMessage.trim() || null },
    { headers: { sessionToken } }
  );

  if (!response.data.success) {
    toast.error(response.data.message || "Failed to send alert");
    navigate("/dashboard");
  } else {
    toast.success("🚨 Alert sent successfully!");

    // Pass coords to nearest stations page
    navigate("/nearest-stations", {
      state: { latitude, longitude },
    });
  }
} catch (err) {
  console.error("❌ Error sending alert:", err);
  toast.error("Failed to send alert. Please try again.");
  navigate("/dashboard");
}

  };

  const handleCancel = () => {
    clearTimeout(timerRef.current);
    toast("Alert cancelled");
    navigate("/dashboard");
  };

  const handleSelectMessage = (msg) => {
    setCustomMessage(msg);
    setIsDropdownOpen(false);
  };

  const circumference = 2 * Math.PI * 45;
  const progress = ((5 - timeLeft) / 5) * circumference;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white p-6">
      <div className="w-full max-w-md text-center bg-gray-800/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg relative">
        <div className="flex justify-center mb-6 relative">
          <div className="relative w-32 h-32 animate-pulse-slow">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="45" stroke="gray" strokeWidth="10" fill="none" />
              <circle
                cx="64"
                cy="64"
                r="45"
                stroke="#ef4444"
                strokeWidth="10"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - progress}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear drop-shadow-[0_0_6px_#ef4444]"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <AlertCircle className="text-red-500 w-8 h-8 mb-2 animate-pulse" />
              <span className="text-3xl font-bold">{timeLeft}</span>
            </div>
          </div>
        </div>

        <p className="text-gray-300 mb-4 text-sm">
          Sending alert in{" "}
          <span className="font-semibold text-white">{timeLeft}</span> seconds
          unless cancelled or sent manually.
        </p>

        {/* ✅ Custom Message Input with internal dropdown */}
        <div className="relative mb-4">
          <textarea
            value={customMessage}
            onFocus={() => {
              setIsPaused(true);
              setIsDropdownOpen(true);
            }}
            onBlur={() => setIsPaused(false)}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="Type custom message or choose below..."
            maxLength={200}
            className="w-full p-3 rounded-lg bg-gray-900/70 border border-gray-700 focus:ring-2 focus:ring-red-500 focus:outline-none resize-none h-28 text-sm relative"
          />

{/* ✅ Dropdown opens to the left side */}
{isDropdownOpen && savedMessages.length > 0 && (
  <div className="absolute right-full mr-3 top-0 bg-gray-900/85 backdrop-blur-md border border-gray-700 rounded-lg shadow-lg z-20 w-64 overflow-y-auto max-h-40">
    {savedMessages.map((msg, i) => (
      <div
        key={i}
        onClick={() => handleSelectMessage(msg)}
        className="px-3 py-2 text-sm text-gray-200 hover:bg-gray-700/70 cursor-pointer border-b border-gray-800 last:border-none"
      >
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-scroll inline-block">{msg}</div>
        </div>
      </div>
    ))}
  </div>
)}


        </div>

        {/* ✅ Buttons stay untouched */}
        <button
          onClick={handleSendAlert}
          className="flex items-center justify-center w-full py-3 mb-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition-all duration-200"
        >
          🚨 Send Immediately
        </button>

        <button
          onClick={handleCancel}
          className="flex items-center justify-center w-full py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-all duration-200"
        >
          <XCircle className="w-5 h-5 mr-2" />
          Cancel Alert
        </button>
      </div>

      {/* ✅ Keyframe for horizontal scrolling long text */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-scroll {
            animation: scroll 8s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
