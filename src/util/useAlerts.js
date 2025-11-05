import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';

export const useAlerts = (filters, page) => {
  const [alerts, setAlerts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  const sessionToken = localStorage.getItem("sessionToken");

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const params = { page, ...filters }; // combine page + all filters
      const { data } = await api.get('/police/alerts', {
        params,
        headers: { sessionToken },
      });
      setAlerts(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      console.error('Error fetching alerts:', err);
      setAlerts([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, [filters, page]);

  return { alerts, totalPages, loading, refetch: fetchAlerts };
};
