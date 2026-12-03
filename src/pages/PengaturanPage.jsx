import React, { useState } from "react";
import { Check, Save } from "lucide-react";
import { useParking } from "../context/ParkingContext";
import AdminLayout from "../layouts/AdminLayout";

export default function PengaturanPage() {
  const { settings, updateSettings } = useParking();
  const [form, setForm] = useState(settings);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      totalCapacity: Number(form.motorCapacity) + Number(form.mobilCapacity),
      motorCapacity: Number(form.motorCapacity),
      mobilCapacity: Number(form.mobilCapacity),
      sensorThresholdCm: Number(form.sensorThresholdCm),
    });
  };

  const toggleBool = (field) => {
    setForm((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <AdminLayout>
      <form onSubmit={handleSubmit} className="grid-2-equal">
        <article className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Konfigurasi Kampus &amp; Kapasitas</h2>
              <p className="card-sub">Atur kapasitas parkir dan jam puncak operasional</p>
            </div>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <label className="field-label">Nama Institusi / Area</label>
            <input
              type="text"
              className="text-input"
              value={form.campusName}
              onChange={(e) => setForm({ ...form, campusName: e.target.value })}
            />
          </div>

          <div className="form-grid-2" style={{ marginBottom: "14px" }}>
            <div>
              <label className="field-label">Kapasitas Slot Motor</label>
              <input
                type="number"
                className="text-input mono"
                value={form.motorCapacity}
                onChange={(e) => setForm({ ...form, motorCapacity: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Kapasitas Slot Mobil</label>
              <input
                type="number"
                className="text-input mono"
                value={form.mobilCapacity}
                onChange={(e) => setForm({ ...form, mobilCapacity: e.target.value })}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div>
              <label className="field-label">Jam Puncak Operasional</label>
              <input
                type="text"
                className="text-input"
                value={form.peakHours}
                onChange={(e) => setForm({ ...form, peakHours: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Batas Sensor HC-SR04 (cm)</label>
              <input
                type="number"
                className="text-input mono"
                value={form.sensorThresholdCm}
                onChange={(e) => setForm({ ...form, sensorThresholdCm: e.target.value })}
              />
            </div>
          </div>
        </article>

        <article className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div className="card-head">
              <div>
                <h2 className="card-title">Preferensi Sistem &amp; Gerbang</h2>
                <p className="card-sub">Aktifkan atau nonaktifkan fitur otomatis pada portal</p>
              </div>
            </div>

            <div className="perm-box">
              {[
                {
                  key: "autoQrVerify",
                  label: "Verifikasi Otomatis Pemindaian QR Gerbang",
                },
                {
                  key: "reservationEnabled",
                  label: "Izinkan Reservasi Slot Harian (Dosen & Mahasiswa)",
                },
                {
                  key: "notifyCapacityAlert",
                  label: "Peringatan Otomatis Saat Area Motor Belakang Padat",
                },
              ].map((opt) => (
                <div
                  key={opt.key}
                  className="perm-row"
                  role="checkbox"
                  aria-checked={form[opt.key]}
                  tabIndex={0}
                  onClick={() => toggleBool(opt.key)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleBool(opt.key);
                    }
                  }}
                >
                  <span>{opt.label}</span>
                  <span className={`perm-check ${form[opt.key] ? "checked" : ""}`}>
                    {form[opt.key] && <Check size={12} />}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "18px" }}>
            <button type="submit" className="btn btn-primary">
              <Save size={15} />
              <span>Simpan Pengaturan</span>
            </button>
          </div>
        </article>
      </form>
    </AdminLayout>
  );
}
