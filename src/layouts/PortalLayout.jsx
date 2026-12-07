import React from "react";
import { GraduationCap, LogOut } from "lucide-react";
import { useParking } from "../context/ParkingContext";

export default function PortalLayout({ children }) {
  const { logout } = useParking();

  return (
    <div className="portal-shell">
      <header className="portal-navbar">
        <div className="portal-nav-left">
          <div className="brand-square">
            <GraduationCap size={20} />
          </div>
          <div>
            <div className="portal-nav-title">SMART PARKIR UNPAM • Mahasiswa</div>
            <div className="portal-nav-sub">Rizky Ramadhan • NIM 211011400421</div>
          </div>
        </div>

        <div className="portal-nav-actions">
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
