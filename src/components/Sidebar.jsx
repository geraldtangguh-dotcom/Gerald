import React from "react";
import {
  BarChart3,
  Car,
  History,
  LayoutGrid,
  LogOut,
  Map,
  Settings,
  Users,
  X,
} from "lucide-react";
import { BRAND } from "../assets/brandData";
import { useParking } from "../context/ParkingContext";

const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "monitoring", label: "Monitoring Parkir", icon: Map },
  { id: "kendaraan", label: "Data Kendaraan", icon: Car },
  { id: "riwayat", label: "Riwayat Parkir", icon: History },
  { id: "pengguna", label: "Data Pengguna", icon: Users },
  { id: "laporan", label: "Laporan", icon: BarChart3 },
  { id: "pengaturan", label: "Pengaturan", icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const { adminPage, setAdminPage, logout } = useParking();

  const handleSelect = (pageId) => {
    setAdminPage(pageId);
    onClose();
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-label="Navigasi Sidebar">
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="brand-square">P</div>
            <div>
              <div className="sidebar-brand-title">{BRAND.appName}</div>
              <div className="sidebar-brand-sub">{BRAND.subtitle}</div>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Tutup menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = adminPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${active ? "active" : ""}`}
                onClick={() => handleSelect(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="nav-item" onClick={logout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
