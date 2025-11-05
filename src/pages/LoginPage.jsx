import { useState } from "react";
import AuthTabs from "../components/AuthTabs";
import UserLoginForm from "./UserLoginPage";
import PoliceLoginForm from "./PoliceLoginForm";

export default function LoginPage() {
  const [mode, setMode] = useState("USER");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700 text-white p-6">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="text-3xl font-bold mb-2">🚨 Emergency Alert</div>
          <p className="text-gray-400 text-sm">Login to access the system</p>
        </div>

        <AuthTabs mode={mode} setMode={setMode} />

        {mode === "USER" ? <UserLoginForm /> : <PoliceLoginForm />}
      </div>
    </div>
  );
}
