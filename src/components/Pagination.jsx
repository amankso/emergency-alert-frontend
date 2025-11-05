import React from 'react';

export const Pagination = ({ page, totalPages, onPageChange }) => {
  return (
    <div className="flex justify-center gap-2 mt-4">
      <button
        disabled={page === 0}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 transition"
      >
        Prev
      </button>
      <span className="px-3 py-1">{page + 1} / {totalPages}</span>
      <button
        disabled={page + 1 >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 transition"
      >
        Next
      </button>
    </div>
  );
};
