import React, { useState, useEffect } from 'react';
import { FilterBar } from '../components/FilterBar';
import { AlertTable } from '../components/AlertTable';
import { Pagination } from '../components/Pagination';
import { useAlerts } from '../util/useAlerts';
import api from '../api/axiosInstance';
import { LogOut, Download, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export const PoliceDashboard = () => {
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(0);
  const [stats, setStats] = useState({ totalAlerts: 0, resolvedAlerts: 0, pendingAlerts: 0 });

  const { alerts, totalPages, loading, refetch } = useAlerts(filters, page);
  const sessionToken = localStorage.getItem("sessionToken");
  const navigate = useNavigate();

  // Fetch dashboard stats
const fetchStats = async () => {
  try {
    const params = new URLSearchParams(filters).toString();
    const { data } = await api.get(`/alerts/alerts/stats?${params}`, { headers: { sessionToken } });
    setStats(data);
  } catch (err) {
    toast.error("Failed to fetch dashboard stats");
    console.error(err);
  }
};


  useEffect(() => {
    fetchStats();
  }, [alerts]);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    setPage(0);
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout', {}, { headers: { sessionToken } });
      localStorage.removeItem("sessionToken");
      toast.success("Logged out successfully");
      navigate('/login');
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  const handleCsvDownload = () => {
    const params = new URLSearchParams(filters).toString();
const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';
window.open(`${baseUrl}/alerts/export?${params}`, "_blank");

    toast.success("CSV download started");
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-b from-gray-100 to-gray-50">
      <Toaster position="top-right" reverseOrder={false} />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Police Dashboard</h1>
        <div className="flex gap-3">
          <button
            onClick={handleCsvDownload}
            className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded shadow hover:bg-green-600 transition"
          >
            <Download size={18} /> Export CSV
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded shadow hover:bg-gray-800 transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Filter & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <FilterBar onFilter={handleFilter} />
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-blue-50 p-4 rounded shadow min-w-[120px]">
            <AlertTriangle size={20} className="text-blue-500" />
            <div>
              <div className="text-sm text-gray-500">Total</div>
              <div className="font-bold text-gray-800">{stats.totalAlerts}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-yellow-50 p-4 rounded shadow min-w-[120px]">
            <Clock size={20} className="text-yellow-500" />
            <div>
              <div className="text-sm text-gray-500">Pending</div>
              <div className="font-bold text-gray-800">{stats.pendingAlerts}</div>

            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-50 p-4 rounded shadow min-w-[120px]">
            <CheckCircle size={20} className="text-green-500" />
            <div>
              <div className="text-sm text-gray-500">Resolved</div>
              <div className="font-bold text-gray-800">{stats.resolvedAlerts}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Table */}
      {loading ? (
        <div className="text-center py-10 text-gray-500 flex flex-col items-center">
          <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
          Loading alerts...
        </div>
      ) : alerts.length === 0 ? (
        <div className="text-center py-10 text-gray-500">No alerts found.</div>
      ) : (
        <>
          <AlertTable alerts={alerts} refetch={refetch} />
          <div className="mt-4">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </>
      )}

      {/* Spinner styles */}
      <style>
        {`
          .loader {
            border-top-color: #3498db;
            animation: spin 1s infinite linear;
          }
          @keyframes spin {
            0% { transform: rotate(0deg);}
            100% { transform: rotate(360deg);}
          }
        `}
      </style>
    </div>
  );
};
