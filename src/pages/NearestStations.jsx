import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import axiosInstance from "../api/axiosInstance";

import {
  Loader2,
  MapPin,
  Phone,
  Copy,
  CheckCircle,
  AlertTriangle,
  Shield,
  Map,
  Home,
} from "lucide-react";

// ...calculateDistance function remains the same
export default function NearestStations() {
  const navigate = useNavigate(); // ✅ Initialize navigate
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [error, setError] = useState("");

  const sessionToken = localStorage.getItem("sessionToken");
  const [coords, setCoords] = useState({ latitude: null, longitude: null });

  // 🧭 Get current location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        console.log("✅ Current position:", pos.coords);
        if (pos.coords.accuracy > 1000) {
          setCoords({ latitude: 28.7607, longitude: 77.5021 });
        } else {
          setCoords({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        }
      },
      (err) => {
        console.error("❌ Geolocation error:", err);
        setError("Failed to fetch location. Please enable GPS.");
      }
    );
  }, []);

  // Helper: Calculate distance in km using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};


  // 📡 Fetch nearest stations
  useEffect(() => {
    const fetchStations = async () => {
      if (!coords.latitude || !coords.longitude) return;
      setLoading(true);
      try {
        const res = await axiosInstance.post(
          "/police/nearest",
          { latitude: coords.latitude, longitude: coords.longitude },
          { headers: { sessionToken } }
        );

        if (Array.isArray(res.data)) {
          const stationsWithDistance = res.data.map((station) => ({
            ...station,
            distance: calculateDistance(
              coords.latitude,
              coords.longitude,
              station.latitude,
              station.longitude
            ),
          }));

          stationsWithDistance.sort((a, b) => a.distance - b.distance);
          setStations(stationsWithDistance);
        } else if (res.data.message) {
          setError(res.data.message);
        } else {
          setError("Unexpected response format.");
        }
      } catch (err) {
        console.error("❌ Error fetching stations:", err);
        setError("Failed to load nearby stations.");
      } finally {
        setLoading(false);
      }
    };

    if (sessionToken && coords.latitude && coords.longitude) {
      fetchStations();
    }
  }, [coords, sessionToken]);

  // 📋 Copy number handler
  const copyToClipboard = async (text, index) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  // ------------------------
  // UI Rendering
  // ------------------------
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-300">
        <Loader2 className="animate-spin w-8 h-8 mb-2" />
        Finding nearby police stations...
      </div>
    );

  if (error)
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-400">
        <AlertTriangle size={36} className="text-yellow-400 mb-3" />
        <p>{error}</p>
      </div>
    );

  if (stations.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-400">
        <AlertTriangle size={40} className="mb-3 text-yellow-500" />
        <p>No nearby stations found.</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 p-6 text-gray-100">
      {/* 🏠 Back to Home / Dashboard Button */}
      <div className="flex justify-start mb-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full text-white font-semibold transition"
        >
          <Home size={16} /> Back to Dashboard
        </button>
      </div>

      <h1 className="text-3xl font-bold mb-8 text-center text-blue-400 flex items-center justify-center gap-2">
        <Shield size={28} className="text-blue-500" /> Nearby Police Stations
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stations.map((station, i) => (
          <div
            key={i}
            className="bg-gray-800/80 border border-gray-700 p-5 rounded-2xl shadow-lg hover:shadow-blue-700/30 hover:scale-[1.02] transition-all duration-300"
          >
            <h2 className="text-xl font-semibold text-blue-300 mb-2 flex items-center justify-between">
              {station.stationName}
              <span className="text-sm text-green-400 font-semibold">
                {station.distance.toFixed(2)} km
              </span>
            </h2>

            <div className="flex items-center gap-2 mb-3 text-gray-300">
              <Phone size={16} className="text-yellow-400" />
              <span className="text-sm">{station.contactNumber}</span>
              <button
                onClick={() => copyToClipboard(station.contactNumber, i)}
                className="ml-2 text-gray-400 hover:text-blue-400 transition"
              >
                {copiedIndex === i ? (
                  <CheckCircle size={16} className="text-green-400" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={16} className="text-red-400" />
              <a
                href={`https://www.google.com/maps?q=${station.latitude},${station.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline flex items-center gap-1"
              >
                <Map size={16} /> View on Map ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
