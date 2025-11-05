import React, { useState } from 'react';

const statusOptions = ['', 'PENDING', 'RESOLVED', 'FAILED']; // Changed SENT -> RESOLVED

export const FilterBar = ({ onFilter }) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [status, setStatus] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [region, setRegion] = useState('');

  const handleApply = () => {
    onFilter({
      mobileNumber: mobileNumber || undefined,
      status: status || undefined,
      from: fromDate ? new Date(fromDate).toISOString() : undefined,
      to: toDate ? new Date(toDate).toISOString() : undefined,
      region: region || undefined,
    });
  };

  const handleReset = () => {
    setMobileNumber('');
    setStatus('');
    setFromDate('');
    setToDate('');
    setRegion('');
    onFilter({});
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="User Mobile"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 w-48"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 w-48"
        >
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s || 'All Status'}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 w-40"
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 w-40"
        />
        <input
          type="text"
          placeholder="Region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 w-48"
        />
      </div>

      {/* Buttons row below filters */}
      <div className="flex gap-4 mt-4">
        <button
          onClick={handleApply}
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition font-semibold shadow"
        >
          Apply
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition font-semibold shadow"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
