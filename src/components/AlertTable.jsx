import React from 'react';
import { Trash2, CheckCircle, HelpCircle } from 'lucide-react';
import api from '../api/axiosInstance';

export const AlertTable = ({ alerts, refetch }) => {
  const sessionToken = localStorage.getItem("sessionToken");

  const log = (level, message, data) => {
    const timestamp = new Date().toISOString();
    switch(level) {
      case 'info':
        console.info(`[INFO - ${timestamp}] ${message}`, data || '');
        break;
      case 'warn':
        console.warn(`[WARN - ${timestamp}] ${message}`, data || '');
        break;
      case 'error':
        console.error(`[ERROR - ${timestamp}] ${message}`, data || '');
        break;
      default:
        console.log(`[LOG - ${timestamp}] ${message}`, data || '');
    }
  };

  const handleDeleteAlert = async (alertId, name) => {
    if (!window.confirm(`Delete alert from ${name}?`)) return;
    try {
      log('info', `Attempting to delete alert`, { alertId, name });
      await api.delete(`/alerts/${alertId}`, { headers: { sessionToken } });
      log('info', `Alert deleted successfully`, { alertId });
      refetch();
    } catch (err) {
      log('error', `Failed to delete alert`, { alertId, error: err });
    }
  };

  const handleResolveAlert = async (alertId) => {
    try {
      log('info', `Attempting to resolve alert`, { alertId });
      await api.patch(`/alerts/${alertId}/resolve`, null, { headers: { sessionToken } });
      log('info', `Alert marked as resolved`, { alertId });
      refetch();
    } catch (err) {
      log('error', `Failed to mark alert as resolved`, { alertId, error: err });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'RESOLVED':
        return <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 font-semibold text-xs">Resolved</span>;
      case 'FAILED':
        return <span className="px-2 py-1 rounded-full bg-red-100 text-red-800 font-semibold text-xs">Failed</span>;
      default:
        return <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-semibold text-xs">Pending</span>;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full table-auto bg-white shadow rounded-lg overflow-hidden border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Name</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Mobile</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Region</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Status</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Message</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Sent To</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Map</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Timestamp</th>
            <th className="p-3 text-left text-sm font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {alerts.map((alert) => (
            <tr key={alert.id} className="hover:bg-gray-50 transition-colors duration-200">
              <td className="p-3 text-sm text-gray-800">{alert.alerteeName}</td>
              <td className="p-3 text-sm text-gray-800">{alert.mobileNumber}</td>
              <td className="p-3 text-sm text-gray-800">{alert.region}</td>
              <td className="p-3">{getStatusBadge(alert.status)}</td>
              <td className="p-3 text-sm text-gray-800">{alert.customMessage}</td>
              <td className="p-3 text-sm text-gray-800">{alert.sentTo?.map(c => c.name).join(", ")}</td>
              <td className="p-3">
                <a href={alert.mapUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline hover:text-blue-700 transition-colors">
                  View Map
                </a>
              </td>
              <td className="p-3 text-sm text-gray-600">{new Date(alert.alertTimestamp).toLocaleString()}</td>
              <td className="p-3 flex gap-2">
                {alert.status !== 'RESOLVED' ? (
                  <button
                    onClick={() => handleResolveAlert(alert.id)}
                    className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded transition-colors text-sm font-medium"
                    title="Mark as resolved"
                  >
                    <HelpCircle size={16} /> Resolve
                  </button>
                ) : (
                  <span className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 rounded text-sm font-medium">
                    <CheckCircle size={16} /> Resolved
                  </span>
                )}
                <button
                  onClick={() => handleDeleteAlert(alert.id, alert.alerteeName)}
                  className="flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 hover:bg-red-100 rounded transition-colors text-sm font-medium"
                  title="Delete alert"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
