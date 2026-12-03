import React from "react";
import { GraduationCap, LogOut, QrCode } from "lucide-react";
import { useParking } from "../context/ParkingContext";

export default function PortalLayout({ mode, children }) {
  const { switchRole, logout } = useParking();
  const isStudent = mode === "Mahasiswa";

  return (
    <div className="portal-shell">
      <header className="portal-navbar">
        <div className="portal-nav-left">
          <div className="brand-square">
            {isStudent ? <GraduationCap size={20} /> : <QrCode size={20} />}
          </div>
          <div>
            <div className="portal-nav-title">
              {isStudent
                ? "SMART PARKIR UNPAM • Mahasiswa"
                : "SMART PARKIR UNPAM • Pos Petugas"}
            </div>
            <div className="portal-nav-sub">
              {isStudent
                ? "Rizky Ramadhan • NIM 211011400421"
                : "Petugas: Agus Suryana (Gerbang Kampus Viktor)"}
            </div>
          </div>
        </div>

        <div className="portal-nav-actions">
          <button
            type="button"
            className="portal-outline-btn"
            onClick={() => switchRole("Admin")}
          >
            Portal Admin
          </button>
          <button
            type="button"
            className="portal-outline-btn"
            onClick={() => switchRole(isStudent ? "Petugas" : "Mahasiswa")}
          >
            {isStudent ? "Portal Petugas" : "Portal Mahasiswa"}
          </button>
          <button type="button" className="portal-logout-btn" onClick={logout}>
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="portal-container">{children}</main>
    </div>
  );
}
