import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import {
  Loader2,
  MapPin,
  MessageSquare,
  Clock,
  Phone,
  AlertTriangle,
  User2,
  Home,
} from "lucide-react";

export default function AlertDashboard() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sessionToken = localStorage.getItem("sessionToken");
  const navigate = useNavigate();

  // 🟢 Fetch alerts
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await axiosInstance.get("/alerts", {
          headers: { sessionToken },
        });
        setAlerts(res.data);
        console.log("📦 Alerts from backend:", res.data);
      } catch (err) {
        console.error("❌ Error fetching alerts:", err);
        setError("Failed to load alert history.");
      } finally {
        setLoading(false);
      }
    };
    if (sessionToken) fetchAlerts();
  }, [sessionToken]);

  // -------------------------
  // UI Rendering
  // -------------------------
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-300">
        <Loader2 className="animate-spin w-8 h-8 mb-2" />
        Loading alerts...
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center h-screen text-red-400">
        ⚠️ {error}
      </div>
    );

  if (alerts.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-400">
        <AlertTriangle size={40} className="mb-3 text-yellow-500" />
        <p>No alerts sent yet.</p>
      </div>
    );

  // ✅ MAIN CONTENT
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 p-6 text-gray-100">
      {/* 🔴 Header Section with Home Button */}
      <div className="flex items-center justify-between mb-8">
        {/* 🏠 Home Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-red-400 hover:text-red-500 transition-all duration-200 hover:scale-105"
        >
          <Home size={22} strokeWidth={2.2} />
          <span className="font-semibold text-sm">Home</span>
        </button>

        {/* 🚨 Header Title */}
        <h1 className="text-3xl font-bold text-red-400 text-center flex-1">
          🚨 Alert History
        </h1>

        {/* Spacer to keep title centered */}
        <div className="w-16"></div>
      </div>

      {/* 🧱 Alerts Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {alerts.map((alert) => {
          let sentContacts = [];
          try {
            sentContacts = alert.sentToJson ? JSON.parse(alert.sentToJson) : [];
          } catch (e) {
            console.error("⚠️ Failed to parse sentContactsJson:", e);
          }

          return (
            <div
              key={alert.id}
              className="bg-gray-800/80 border border-gray-700 p-5 rounded-2xl shadow-lg hover:shadow-red-700/30 hover:scale-[1.02] transition-all duration-300"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-gray-400 font-mono">
                  #{alert.id}
                </span>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    alert.status === "SENT"
                      ? "bg-green-600/20 text-green-400 border border-green-600/40"
                      : "bg-red-600/20 text-red-400 border border-red-600/40"
                  }`}
                >
                  {alert.status}
                </span>
              </div>

              {/* Timestamp */}
              <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                <Clock size={16} className="text-blue-400" />
                <span>
                  {new Date(alert.alertTimestamp).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>

              {/* Message */}
              <div className="flex items-start gap-2 text-sm mb-3">
                <MessageSquare size={16} className="text-purple-400 mt-0.5" />
                <p className="text-gray-200">
                  {alert.customMessage || (
                    <span className="italic text-gray-500">
                      No custom message
                    </span>
                  )}
                </p>
              </div>

              {/* Contacts */}
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-1">
                  <Phone size={16} className="text-yellow-400" />
                  <span className="text-sm font-semibold text-gray-300">
                    Sent To:
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {sentContacts.length > 0 ? (
                    sentContacts.map((c, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-1 text-xs px-3 py-1 rounded-full border ${
                          c.status === "SENT"
                            ? "bg-green-500/10 border-green-500/40 text-green-300"
                            : "bg-red-500/10 border-red-500/40 text-red-300"
                        }`}
                      >
                        <User2 size={12} />
                        <span>
                          {c.name} ({c.relation})
                        </span>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-gray-500 ml-1">
                      No contact info
                    </span>
                  )}
                </div>
              </div>

              {/* Map */}
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-red-400" />
                {alert.mapUrl ? (
                  <a
                    href={alert.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    View on Map ↗
                  </a>
                ) : (
                  <span className="text-gray-500">Location not available</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
