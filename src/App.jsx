import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignupPage from "./pages/SignupPage";
import { Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";// you can create this next
import DashboardPage from "./pages/DashboardPage";// you can create this next
import SendAlertPage from "./pages/SendAlertPage";// you can create this next
import AlertDashboard from "./pages/AlertDashboard";// you can create this next
import CustomMessagesPage from "./pages/CustomMessagesPage";// you can create this next
import NearestStations from "./pages/NearestStations";// you can create this next
import Level2Page from "./pages/Level2Page";// you can create this next 
import PoliceLoginForm from "./pages/PoliceLoginForm";// you can create this next
import { PoliceDashboard } from "./pages/PoliceDashboard";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/send-alert" element={<SendAlertPage />} />
        <Route path="/alerts" element={<AlertDashboard />} />
        <Route path="/predefined-messages" element={<CustomMessagesPage />} />
        <Route path="/nearest-stations" element={<NearestStations />} />
        <Route path="/level2" element={<Level2Page />} />
        <Route path="/police-login" element={<PoliceLoginForm />} />
        <Route path="/admin-dashboard" element={<PoliceDashboard />} />

      </Routes>
      
    </Router>
  );
}

export default App;
