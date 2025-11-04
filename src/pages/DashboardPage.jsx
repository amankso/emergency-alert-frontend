import { useState, useEffect } from "react";
import { User, Edit2, LogOut, Bell, Home, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import ContactModal from "../components/ContactModal";
import toast from "react-hot-toast";
import CustomMessagesButton from "../components/CustomMessagesButton";

export default function DashboardPage() {
  const [username, setUsername] = useState("");
  const [contacts, setContacts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const sessionToken = localStorage.getItem("authToken");

  useEffect(() => {
    if (!sessionToken) {
      navigate("/login");
      return;
    }
    fetchUserData();
    fetchContacts();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await axiosInstance.get("/user/profile", {
        headers: { sessionToken },
      });
      setUsername(response.data.username || "User");
    } catch {
      setUsername("User");
    }
  };

  const fetchContacts = async () => {
    try {
      const response = await axiosInstance.get("/contacts", {
        headers: { sessionToken },
      });
      setContacts(response.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load contacts");
    }
  };

  const handleLogout = async () => {
    try {
      await axiosInstance.post(
        "/auth/logout",
        {},
        { headers: { sessionToken } }
      );
      localStorage.removeItem("authToken");
      toast.success("Logged out successfully");
      navigate("/login");
    } catch {
      toast.error("Error logging out");
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white">
      {/* Sidebar */}
      <div className="w-1/4 bg-gray-800/60 backdrop-blur-md p-6 flex flex-col justify-between border-r border-gray-700/50">
        <div>
          {/* Profile */}
          <div className="text-center mb-10">
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 bg-red-500/20 rounded-full blur-md"></div>
              <User className="w-16 h-16 mx-auto text-red-500 relative z-10" />
            </div>
            <h2 className="text-xl font-semibold mt-3">{username}</h2>
            <p className="text-gray-400 text-sm">Active User</p>
          </div>

          {/* Navigation */}
<nav className="space-y-3">
  <button
    onClick={() => navigate("/dashboard")}
    className="text-red-400 flex items-center gap-3 w-full text-left py-2 px-4 rounded-xl bg-gray-700/50 hover:bg-gray-700 transition-all"
  >
    <Home size={18} />
    Home
  </button>
  <button
    onClick={() => navigate("/alerts")}
    className="text-red-400 flex items-center gap-3 w-full text-left py-2 px-4 rounded-xl bg-gray-700/50 hover:bg-gray-700 transition-all"
  >
    <Bell size={18} />
    Alert Dashboard
  </button>

  {/* ✅ Add this */}
  <CustomMessagesButton />
</nav>

        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center w-full py-2 px-4 rounded-xl bg-red-600 hover:bg-red-700 space-x-2 mt-6 transition-all"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>

      {/* Main Section */}
      <div className="flex-1 p-10 relative overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-red-400 flex items-center gap-2">
            <Shield size={26} className="text-red-500" /> Dashboard
          </h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 bg-gray-700 px-4 py-2 rounded-xl hover:bg-gray-600 shadow-md transition-all"
          >
            <Edit2 size={18} />
            <span>Edit Contacts</span>
          </button>
        </div>

        {/* Contacts Section */}
        <div className="bg-gray-800/70 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-blue-400">
            Emergency Contacts
          </h2>

          {contacts.length === 0 ? (
            <p className="text-gray-400 italic text-center py-4">
              No contacts added yet. Click “Edit Contacts” to add some.
            </p>
          ) : (
            <div
              className={`space-y-3 ${
                contacts.length > 3
                  ? "max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800"
                  : ""
              }`}
              style={{
                scrollbarColor: "#374151 #1f2937",
                scrollbarWidth: "thin",
              }}
            >
              {contacts.map((c, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-700/50 px-5 py-3 rounded-xl border border-gray-600/40 hover:border-gray-500 transition-all"
                >
                  <div>
                    <p className="text-base font-medium">{c.name}</p>
                    <p className="text-gray-400 text-sm">{c.mobileNumber}</p>
                  </div>
                  <span className="text-sm px-3 py-1 rounded-full bg-gray-600/40 text-gray-300">
                    {c.relation || "Not Set"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Send Alert Button */}
        <div className="flex justify-center mt-20">
          <button
            onClick={() => navigate("/send-alert")}
            className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold text-xl py-8 px-24 rounded-2xl shadow-xl shadow-red-700/30 transition-all duration-200 hover:scale-[1.03]"
          >
            🚨 Send Alert
          </button>
        </div>

        {/* Contact Modal */}
        {isModalOpen && (
          <ContactModal
            onClose={() => setIsModalOpen(false)}
            onUpdate={fetchContacts}
            requireRelation={true}
          />
        )}
      </div>
    </div>
  );
}
