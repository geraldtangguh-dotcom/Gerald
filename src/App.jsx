import React from "react";
import ToastContainer from "./components/ToastContainer";
import { ParkingProvider, useParking } from "./context/ParkingContext";
import DashboardAdminPage from "./pages/DashboardAdminPage";
import DashboardMahasiswaPage from "./pages/DashboardMahasiswaPage";
import DashboardPetugasPage from "./pages/DashboardPetugasPage";
import DataKendaraanPage from "./pages/DataKendaraanPage";
import DataPenggunaPage from "./pages/DataPenggunaPage";
import LaporanPage from "./pages/LaporanPage";
import LoginPage from "./pages/LoginPage";
import MonitoringParkirPage from "./pages/MonitoringParkirPage";
import PengaturanPage from "./pages/PengaturanPage";
import RiwayatParkirPage from "./pages/RiwayatParkirPage";

function AppRouter() {
  const { isAuthenticated, activeRole, adminPage } = useParking();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  if (activeRole === "Mahasiswa") {
    return <DashboardMahasiswaPage />;
  }

  if (activeRole === "Petugas") {
    return <DashboardPetugasPage />;
  }

  switch (adminPage) {
    case "monitoring":
      return <MonitoringParkirPage />;
    case "kendaraan":
      return <DataKendaraanPage />;
    case "riwayat":
      return <RiwayatParkirPage />;
    case "pengguna":
      return <DataPenggunaPage />;
    case "laporan":
      return <LaporanPage />;
    case "pengaturan":
      return <PengaturanPage />;
    case "dashboard":
    default:
      return <DashboardAdminPage />;
  }
}

export default function App() {
  return (
    <ParkingProvider>
      <AppRouter />
      <ToastContainer />
    </ParkingProvider>
  );
}
