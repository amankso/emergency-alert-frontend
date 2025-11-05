import { useState, useEffect } from "react";
import { X, Trash2, Plus } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import toast from "react-hot-toast";

export default function ContactModal({ onClose, onUpdate }) {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", mobileNumber: "", relation: "" });
  const sessionToken = localStorage.getItem("sessionToken");


  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axiosInstance.get("/contacts", {
        headers: { sessionToken },
      });
      setContacts(response.data || []);
    } catch {
      toast.error("Failed to load contacts");
    }
  };

  const handleAdd = async () => {
    if (!form.name || !form.mobileNumber) {
      toast.error("Name and mobile are required");
      return;
    }
    try {
      await axiosInstance.post("/contacts", form, {
        headers: { sessionToken },
      });
      toast.success("Contact added");
      setForm({ name: "", mobileNumber: "", relation: "" });
      fetchContacts();
      onUpdate();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add contact");
    }
  };

  const handleDelete = async (mobileNumber) => {
    try {
      await axiosInstance.delete(`/contacts/${mobileNumber}`, {
        headers: { sessionToken },
      });
      toast.success("Contact deleted");
      fetchContacts();
      onUpdate();
    } catch {
      toast.error("Error deleting contact");
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-70 z-50">
      <div className="bg-gray-900 w-full max-w-lg rounded-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X size={22} />
        </button>

        <h2 className="text-xl font-bold text-red-400 mb-4">Manage Contacts</h2>

        {/* Existing Contacts */}
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {contacts.map((c) => (
            <div
              key={c.mobileNumber}
              className="flex justify-between items-center bg-gray-800 p-3 rounded-lg"
            >
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-gray-400 text-sm">
                  {c.mobileNumber} — {c.relation}
                </p>
              </div>
              <button
                onClick={() => handleDelete(c.mobileNumber)}
                className="text-red-500 hover:text-red-400"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Add New Contact */}
        <div className="mt-6 space-y-3">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-700"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-700"
            value={form.mobileNumber}
            onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
          />
          <input
            type="text"
            placeholder="Relation"
            className="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-700"
            value={form.relation}
            onChange={(e) => setForm({ ...form, relation: e.target.value })}
          />
          <button
            onClick={handleAdd}
            className="flex items-center justify-center space-x-2 w-full py-2 bg-red-500 hover:bg-red-600 rounded-lg"
          >
            <Plus size={18} />
            <span>Add Contact</span>
          </button>
        </div>
      </div>
    </div>
  );
}
