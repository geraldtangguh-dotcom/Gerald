import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import QrCodeGraphic from "./QrCodeGraphic";

export default function VehicleModal({ mode, vehicle, onClose, onSave }) {
  const [form, setForm] = useState({
    plate: "",
    owner: "",
    role: "Mahasiswa",
    nimNip: "",
    type: "Motor",
    brandModel: "",
    status: "Keluar",
  });

  useEffect(() => {
    if (vehicle && (mode === "edit" || mode === "qr")) {
      setForm({
        plate: vehicle.plate || "",
        owner: vehicle.owner || "",
        role: vehicle.role || "Mahasiswa",
        nimNip: vehicle.nimNip || "",
        type: vehicle.type || "Motor",
        brandModel: vehicle.brandModel || "",
        status: vehicle.status || "Keluar",
      });
    } else {
      setForm({
        plate: "",
        owner: "",
        role: "Mahasiswa",
        nimNip: "",
        type: "Motor",
        brandModel: "",
        status: "Keluar",
      });
    }
  }, [mode, vehicle]);

  if (!mode) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.plate.trim() || !form.owner.trim() || !form.nimNip.trim()) return;
    onSave(form);
    onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-head">
          <h3 className="modal-title">
            {mode === "qr" && "QR Code Identitas Kendaraan"}
            {mode === "add" && "Tambah Kendaraan Terdaftar"}
            {mode === "edit" && "Edit Data Kendaraan"}
          </h3>
          <button
            type="button"
            className="icon-action-btn"
            onClick={onClose}
            aria-label="Tutup modal"
          >
            <X size={16} />
          </button>
        </div>

        {mode === "qr" && vehicle ? (
          <div>
            <div className="qr-frame">
              <QrCodeGraphic value={vehicle.plate} size={172} />
            </div>
            <div className="qr-meta-box">
              <div className="mono" style={{ fontWeight: 800, fontSize: "1.05rem" }}>
                {vehicle.plate}
              </div>
              <div style={{ fontSize: "0.82rem", color: "#475569", marginTop: "4px" }}>
                {vehicle.owner} ({vehicle.role}) • {vehicle.type} - {vehicle.brandModel}
              </div>
              <div style={{ marginTop: "8px" }}>
                <span
                  className={`pill ${
                    vehicle.status === "Sedang Parkir" ? "pill-green" : "pill-slate"
                  }`}
                >
                  {vehicle.status}
                </span>
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid-2" style={{ marginBottom: "12px" }}>
              <div>
                <label className="field-label">Nomor Polisi</label>
                <input
                  type="text"
                  className="text-input mono"
                  placeholder="Contoh: B 4912 SYZ"
                  value={form.plate}
                  onChange={(e) => setForm({ ...form, plate: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="field-label">NIM / NIP</label>
                <input
                  type="text"
                  className="text-input mono"
                  placeholder="211011400421"
                  value={form.nimNip}
                  onChange={(e) => setForm({ ...form, nimNip: e.target.value })}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: "12px" }}>
              <label className="field-label">Nama Pemilik</label>
              <input
                type="text"
                className="text-input"
                placeholder="Nama lengkap pemilik"
                value={form.owner}
                onChange={(e) => setForm({ ...form, owner: e.target.value })}
                required
              />
            </div>

            <div className="form-grid-2" style={{ marginBottom: "12px" }}>
              <div>
                <label className="field-label">Peran Pemilik</label>
                <select
                  className="text-input"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="Mahasiswa">Mahasiswa</option>
                  <option value="Dosen">Dosen</option>
                  <option value="Staf">Staf</option>
                </select>
              </div>
              <div>
                <label className="field-label">Jenis Kendaraan</label>
                <select
                  className="text-input"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="Motor">Motor</option>
                  <option value="Mobil">Mobil</option>
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div>
                <label className="field-label">Merk &amp; Tipe</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Yamaha NMAX / Honda CR-V"
                  value={form.brandModel}
                  onChange={(e) => setForm({ ...form, brandModel: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="field-label">Status Parkir</label>
                <select
                  className="text-input"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Sedang Parkir">Sedang Parkir</option>
                  <option value="Keluar">Keluar</option>
                </select>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                {mode === "add" ? "Simpan Kendaraan" : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
