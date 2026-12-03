import React, { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useParking } from "../context/ParkingContext";

const PAGE_HEADER_META = {
  dashboard: {
    title: "Dashboard Admin",
    subtitle: "Ringkasan operasional parkir Kampus Pusat & Kampus Viktor",
    showTopControls: true,
  },
  monitoring: {
    title: "Monitoring Parkir Real-Time",
    subtitle: "Pembaruan sensor slot motor dan mobil seluruh area kampus UNPAM",
    showTopControls: false,
  },
  kendaraan: {
    title: "Data Kendaraan Terdaftar",
    subtitle: "Kelola kendaraan mahasiswa, dosen, dan staf Universitas Pamulang",
    showTopControls: false,
  },
  riwayat: {
    title: "Riwayat & Laporan Parkir",
    subtitle: "Catatan lalu lintas kendaraan masuk dan keluar area kampus UNPAM",
    showTopControls: false,
  },
  pengguna: {
    title: "Manajemen Pengguna & Hak Akses",
    subtitle: "Kelola akun mahasiswa, dosen, staf, dan petugas keamanan parkir",
    showTopControls: false,
  },
  laporan: {
    title: "Laporan & Analitik Parkir",
    subtitle: "Rekapitulasi utilisasi lahan parkir, tren harian, dan ekspor dokumen",
    showTopControls: false,
  },
  pengaturan: {
    title: "Pengaturan Sistem",
    subtitle: "Konfigurasi kapasitas zona, batas sensor HC-SR04, dan preferensi portal",
    showTopControls: false,
  },
};

export default function AdminLayout({ children, headerActions = null }) {
  const { adminPage, activeRole, switchRole } = useParking();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const meta = PAGE_HEADER_META[adminPage] || PAGE_HEADER_META.dashboard;

  return (
    <div className="admin-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="admin-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu navigasi"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="page-title">{meta.title}</h1>
              <p className="page-subtitle">{meta.subtitle}</p>
            </div>
          </div>

          <div className="topbar-right">
            {headerActions}
            {meta.showTopControls && (
              <>
                <div className="role-switcher" role="group" aria-label="Pindah portal peran">
                  {["Admin", "Petugas", "Mahasiswa"].map((role) => (
                    <button
                      key={role}
                      type="button"
                      className={`role-switch-btn ${activeRole === role ? "active" : ""}`}
                      onClick={() => switchRole(role)}
                    >
                      {role}
                    </button>
                  ))}
                </div>

                <div className="user-chip">
                  <div className="user-avatar">AS</div>
                  <div>
                    <div className="user-name">Andi Setiawan</div>
                    <div className="user-role-sub">Admin Parkir</div>
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
