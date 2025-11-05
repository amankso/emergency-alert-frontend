import { useEffect, useState } from "react";
import { Save, ArrowLeft, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import toast from "react-hot-toast";

export default function CustomMessagesPage() {
  const navigate = useNavigate();
  const sessionToken = localStorage.getItem("sessionToken");
  const [messages, setMessages] = useState(["", "", ""]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!sessionToken) {
      navigate("/login");
      return;
    }
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await axiosInstance.get("/user/predefined-messages", {
        headers: { sessionToken },
      });
      const fetched = res.data || [];
      setMessages([fetched[0] || "", fetched[1] || "", fetched[2] || ""]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load messages");
    }
  };

  const handleSave = async () => {
    try {
      setIsLoading(true);
      await axiosInstance.post(
        "/user/predefined-messages",
        messages,
        { headers: { sessionToken } }
      );
      toast.success("Messages updated successfully");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update messages");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white flex flex-col items-center py-10 px-4">
      {/* Header */}
      <div className="flex justify-between items-center w-full max-w-2xl mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-gray-200 transition-all"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h1 className="text-2xl font-bold text-red-400 flex items-center gap-2">
          <Pencil size={20} /> Custom Messages
        </h1>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-2xl bg-gray-900/70 p-6 rounded-2xl shadow-md border border-gray-700/60 backdrop-blur-md">
        <p className="text-gray-400 mb-5 text-sm">
          Save up to{" "}
          <span className="text-red-400 font-semibold">3</span> predefined
          messages for faster alerts.
        </p>

        <div className="space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className="relative">
              <label className="text-sm text-gray-300 mb-1 block">
                Message {idx + 1}
              </label>
              <textarea
                value={msg}
                onChange={(e) => {
                  const newMsgs = [...messages];
                  newMsgs[idx] = e.target.value;
                  setMessages(newMsgs);
                }}
                placeholder={`Enter custom message ${idx + 1}...`}
                rows={2} // ⬅️ reduced height
                className="w-full bg-gray-950/60 text-gray-100 p-3 rounded-xl border border-gray-700 focus:ring-2 focus:ring-red-500 focus:outline-none resize-none transition-all hover:border-gray-600"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-2.5 rounded-xl font-medium transition-all disabled:opacity-50"
          >
            <Save size={18} />
            {isLoading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
