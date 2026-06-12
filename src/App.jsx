import { Routes, Route } from "react-router-dom";

import Dashboard from "./page/Dashboard";
import Rooms from "./page/Rooms";
import RoomDetail from "./page/RoomDetail";
import Payment from "./page/Payment";
import DamageReport from "./page/DamageReport";
import AdminDashboard from "./page/AdminDashboard";
import ManageTenant from "./page/ManageTenant";
import FinanceReport from "./page/FinanceReport";
import Customers from "./page/Customers";
import ErrorPage from "./page/ErrorPage";
import NotFound from "./page/NotFound";
import GuestDashboard from "./page/GuestDashboard";
import ManageRoom from "./page/ManageRoom";

import Login from "./page/auth/Login";
import Register from "./page/auth/Register";
import Forgot from "./page/auth/Forgot";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<GuestDashboard />} />

      <Route path="/register" element={<Register />} />
      <Route path="/forgot" element={<Forgot />} />

      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/room-detail/:id" element={<RoomDetail />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/damage-report" element={<DamageReport />} />

      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/manage-tenant" element={<ManageTenant />} />
      <Route path="/manage-room" element={<ManageRoom />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/finance-report" element={<FinanceReport />} />

      <Route path="/error" element={<ErrorPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
