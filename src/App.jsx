import React from "react";
import ToastContainer from "./components/ToastContainer";
import { ParkingProvider, useParking } from "./context/ParkingContext";
import DashboardMahasiswaPage from "./pages/DashboardMahasiswaPage";
import LoginPage from "./pages/LoginPage";

function AppRouter() {
  const { isAuthenticated } = useParking();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return <DashboardMahasiswaPage />;
}

export default function App() {
  return (
    <ParkingProvider>
      <AppRouter />
      <ToastContainer />
    </ParkingProvider>
  );
}
