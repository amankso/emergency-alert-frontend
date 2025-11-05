import NearestStations from "./NearestStations";
import { useNavigate } from "react-router-dom";

export default function Level2Page() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-gray-900">
      {/* 🔹 Render the existing nearest stations component */}
      <NearestStations />

      {/* 🔹 Fixed Home button at bottom-right */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg shadow-lg transition-all"
        >
          🏠 Home
        </button>
      </div>
    </div>
  );
}
