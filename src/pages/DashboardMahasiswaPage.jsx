import React, { useState } from "react";
import { PlusCircle } from "lucide-react";
import QrCodeGraphic from "../components/QrCodeGraphic";
import { useParking } from "../context/ParkingContext";
import PortalLayout from "../layouts/PortalLayout";

export default function DashboardMahasiswaPage() {
  const { vehicles, studentHistory, registerStudentVehicle } = useParking();

  const [plate, setPlate] = useState("");
  const [vehicleType, setVehicleType] = useState("Sepeda Motor");
  const [brandModel, setBrandModel] = useState("");

  const activeStudentVehicle =
    vehicles.find((v) => v.nimNip === "211011400421") || vehicles[0];

  const handleRegister = (e) => {
    e.preventDefault();
    const ok = registerStudentVehicle({
      plate,
      type: vehicleType === "Mobil" ? "Mobil" : "Motor",
      brandModel,
    });
    if (ok) {
      setPlate("");
      setBrandModel("");
    }
  };

  return (
    <PortalLayout mode="Mahasiswa">
      {/* Top 3 Campus Availability Cards */}
      <section className="kpi-grid-3">
        <article className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-label">Kampus Viktor (Gedung A)</div>
            <span className="pill pill-green">Tersedia</span>
          </div>
          <div className="kpi-num green">184 Slot</div>
          <div className="kpi-sub">Motor: 142 kosong • Mobil: 42 kosong</div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-label">Kampus Pusat (Pamulang)</div>
            <span className="pill pill-green">Tersedia</span>
          </div>
          <div className="kpi-num green">144 Slot</div>
          <div className="kpi-sub">Motor: 110 kosong • Mobil: 34 kosong</div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-label">Area Motor Belakang</div>
            <span className="pill pill-amber">Hampir Penuh</span>
          </div>
          <div className="kpi-num amber">34 Slot</div>
          <div className="kpi-sub">Khusus sepeda motor mahasiswa</div>
        </article>
      </section>

      {/* QR Code + Registration Form */}
      <section className="grid-38-62">
        <article className="card">
          <h2 className="card-title">QR Code Identitas Kendaraan</h2>
          <p className="card-sub">Pindai di gerbang masuk dan keluar kampus</p>

          <div className="qr-frame">
            <QrCodeGraphic value={activeStudentVehicle?.plate || "B 4821 SYK"} size={146} />
          </div>

          <div className="qr-meta-box">
            <div className="mono" style={{ fontWeight: 800, fontSize: "0.95rem" }}>
              {activeStudentVehicle?.plate || "B 4821 SYK"}
            </div>
            <div style={{ fontSize: "0.75rem", color: "#64748b", marginTop: "3px" }}>
              {activeStudentVehicle?.brandModel || "Yamaha NMAX 155"} • Terverifikasi Aktif
            </div>
          </div>
        </article>

        <article className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <h2 className="card-title">Registrasi Kendaraan Baru</h2>
            <p className="card-sub">
              Daftarkan kendaraan pribadi Anda untuk mendapatkan QR Code parkir resmi
            </p>

            <form id="studentRegForm" onSubmit={handleRegister} style={{ marginTop: "20px" }}>
              <div className="form-grid-2" style={{ marginBottom: "14px" }}>
                <div>
                  <label htmlFor="studentPlate" className="field-label">
                    Nomor Polisi
                  </label>
                  <input
                    id="studentPlate"
                    type="text"
                    className="text-input mono"
                    placeholder="Contoh: B 4912 SYZ"
                    value={plate}
                    onChange={(e) => setPlate(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="studentVehicleType" className="field-label">
                    Jenis Kendaraan
                  </label>
                  <select
                    id="studentVehicleType"
                    className="text-input"
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                  >
                    <option value="Sepeda Motor">Sepeda Motor</option>
                    <option value="Mobil">Mobil</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="studentBrandModel" className="field-label">
                  Merk &amp; Tipe Kendaraan
                </label>
                <input
                  id="studentBrandModel"
                  type="text"
                  className="text-input"
                  placeholder="Contoh: Honda Vario 160 CBS Hitam"
                  value={brandModel}
                  onChange={(e) => setBrandModel(e.target.value)}
                />
              </div>
            </form>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "18px" }}>
            <button type="submit" form="studentRegForm" className="btn btn-primary">
              <PlusCircle size={16} />
              <span>Ajukan Registrasi</span>
            </button>
          </div>
        </article>
      </section>

      {/* Personal Parking History */}
      <section className="card">
        <div className="card-head">
          <div>
            <h2 className="card-title">Riwayat Parkir Pribadi</h2>
            <p className="card-sub">Catatan kunjungan parkir Anda pada semester berjalan</p>
          </div>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Area Kampus</th>
                <th>Slot</th>
                <th>Masuk</th>
                <th>Keluar</th>
              </tr>
            </thead>
            <tbody>
              {studentHistory.map((row) => (
                <tr key={row.id}>
                  <td className="mono">{row.date}</td>
                  <td className="cell-main">{row.area}</td>
                  <td className="mono" style={{ color: "#1d56e8", fontWeight: 700 }}>
                    {row.slot}
                  </td>
                  <td className="mono" style={{ color: row.active ? "#16a34a" : "#0f172a", fontWeight: 600 }}>
                    {row.entry}
                  </td>
                  <td className={row.active ? "" : "mono"}>{row.exit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PortalLayout>
  );
}
