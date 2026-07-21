import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import GuestDashboard from "./page/GuestDashboard";
import Dashboard from "./page/Dashboard";
import Payment from "./page/Payment";
import DamageReport from "./page/DamageReport";

import AdminDashboard from "./page/AdminDashboard";
import Customers from "./page/Customers";
import ManageRoom from "./page/ManageRoom";
import PembayaranMasuk from "./page/PembayaranMasuk";
import AdminDamageReport from "./page/AdminDamageReport";
import FinanceReport from "./page/FinanceReport";

import Login from "./page/auth/Login";
import Register from "./page/auth/Register";
import Forgot from "./page/auth/Forgot";
import RoomDetail from "./page/RoomDetail";
import NotFound from "./page/NotFound";


export default function App() {
  return (
    <Routes>
      {/* Guest */}
      <Route path="/" element={<GuestDashboard />} />
      <Route path="/room-detail/:id" element={<RoomDetail />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot" element={<Forgot />} />

      {/* Penghuni */}
      <Route element={<MainLayout role="user" />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/damage-report" element={<DamageReport />} />
      </Route>

      {/* Admin */}
      <Route element={<MainLayout role="admin" />}>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-tenant" element={<Customers />} />
        <Route path="/manage-room" element={<ManageRoom />} />
        <Route path="/admin-payment" element={<PembayaranMasuk />} />
        <Route path="/admin-damage-report" element={<AdminDamageReport />} />
        <Route path="/finance-report" element={<FinanceReport />} />
        <Route path="/admin-payment" element={<PembayaranMasuk />} />
      </Route>

      {/* Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}