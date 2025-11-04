import { useState } from "react";
import { Edit3 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CustomMessagesButton() {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        onClick={() => navigate("/predefined-messages")}
        className="flex items-center gap-3 w-full text-left py-2 px-4 rounded-xl 
                   bg-gray-700/40 hover:bg-gray-700/60 transition-all 
                   text-gray-200 hover:text-white shadow-sm border border-transparent 
                   hover:border-gray-600"
      >
        <Edit3 size={18} className="text-red-400" />
        <span className="text-red-400 font-medium">Custom Messages</span>
      </button>

      {isHovered && (
        <div
          className="absolute left-1/2 -translate-x-1/2 mt-2 z-50 
                     bg-gray-900/95 border border-gray-700 px-3 py-2 rounded-lg 
                     text-xs text-gray-300 shadow-lg w-56 text-center 
                     animate-fadeIn"
        >
          Quickly access & manage your predefined alert messages for faster response.
        </div>
      )}
    </div>
  );
}
