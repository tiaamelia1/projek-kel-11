import { useEffect, useState } from "react";
import Loading from "./components/Loading";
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

import Login from "./page/auth/Login";
import Register from "./page/auth/Register";
import Forgot from "./page/auth/Forgot";

export default function App() {
  const [page, setPage] = useState("login");
  const [loading, setLoading] = useState(true);

  const goTo = (target) => {
    setLoading(true);

    setTimeout(() => {
      setPage(target);
      setLoading(false);
      window.scrollTo(0, 0);
    }, 300);
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      {page === "login" && <Login goTo={goTo} />}
      {page === "register" && <Register goTo={goTo} />}
      {page === "forgot" && <Forgot goTo={goTo} />}

      {page === "dashboard" && <Dashboard goTo={goTo} />}
      {page === "rooms" && <Rooms goTo={goTo} />}
      {page === "room-detail" && <RoomDetail goTo={goTo} />}
      {page === "payment" && <Payment goTo={goTo} />}
      {page === "damage-report" && <DamageReport goTo={goTo} />}

      {page === "admin-dashboard" && <AdminDashboard goTo={goTo} />}
      {page === "manage-tenant" && <ManageTenant goTo={goTo} />}
      {page === "customers" && <Customers goTo={goTo} />}
      {page === "finance-report" && <FinanceReport goTo={goTo} />}

      {page === "error" && <ErrorPage goTo={goTo} />}
      {page === "not-found" && <NotFound goTo={goTo} />}
    </>
  );
}
