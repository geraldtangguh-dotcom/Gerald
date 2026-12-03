import React from "react";
import { Bell, X } from "lucide-react";
import { useParking } from "../context/ParkingContext";

export default function ToastContainer() {
  const { toasts, dismissToast } = useParking();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" aria-live="polite" aria-label="Notifikasi sistem">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item ${toast.type}`}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <Bell size={15} style={{ marginTop: "2px", flexShrink: 0 }} />
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Tutup notifikasi"
            style={{
              background: "transparent",
              border: "none",
              color: "#cbd5e1",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
