export default function AuthTabs({ mode, setMode }) {
  return (
    <div className="flex justify-center mb-6">
      <button
        onClick={() => setMode("USER")}
        className={`px-4 py-2 rounded-l-lg font-semibold transition-all duration-200 ${
          mode === "USER" ? "bg-red-600 text-white" : "bg-gray-700 text-gray-300"
        }`}
      >
        User Login
      </button>
      <button
        onClick={() => setMode("POLICE")}
        className={`px-4 py-2 rounded-r-lg font-semibold transition-all duration-200 ${
          mode === "POLICE" ? "bg-red-600 text-white" : "bg-gray-700 text-gray-300"
        }`}
      >
        Police Login
      </button>
    </div>
  );
}
