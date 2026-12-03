import React, { useState } from "react";
import { Bike, Car, CheckCircle2, LogIn, LogOut, QrCode } from "lucide-react";
import { useParking } from "../context/ParkingContext";
import PortalLayout from "../layouts/PortalLayout";

export default function DashboardPetugasPage() {
  const { activeParked, motorSlots, mobilSlots, verifyGateAction } = useParking();
  const [qrInput, setQrInput] = useState("B 4821 SYK");

  const deltaMotor = motorSlots.filter((s) => s.status === "Kosong").length - 4;
  const deltaMobil = mobilSlots.filter((s) => s.status === "Kosong").length - 4;

  const freeMotor = 286 + deltaMotor;
  const freeMobil = 126 + deltaMobil;
  const totalFree = freeMotor + freeMobil;
  const totalActiveCount = 1038 + (activeParked.length - 4);

  return (
    <PortalLayout mode="Petugas">
      {/* Top 3 KPIs */}
      <section className="kpi-grid-3">
        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Slot Tersedia (Total)</div>
              <div className="kpi-num green">{totalFree}</div>
            </div>
            <div className="kpi-icon-box kpi-icon-green">
              <CheckCircle2 size={18} />
            </div>
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Slot Motor Kosong</div>
              <div className="kpi-num">{freeMotor}</div>
            </div>
            <div className="kpi-icon-box kpi-icon-blue">
              <Bike size={18} />
            </div>
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Slot Mobil Kosong</div>
              <div className="kpi-num blue">{freeMobil}</div>
            </div>
            <div className="kpi-icon-box kpi-icon-blue">
              <Car size={18} />
            </div>
          </div>
        </article>
      </section>

      {/* Scanner & Active Vehicles Table */}
      <section className="grid-38-62">
        <article className="card">
          <h2 className="card-title">Scan QR Code Kendaraan</h2>
          <p className="card-sub">
            Arahkan kamera gerbang ke QR Code KTM atau aplikasi mahasiswa
          </p>

          <div className="scanner-viewport">
            <div className="scanner-reticle">
              <QrCode size={34} />
            </div>
            <span>Kamera Gerbang Aktif • Siap Memindai (Simulasi)</span>
          </div>

          <label htmlFor="officerQrInput" className="field-label">
            Atau Masukkan Kode QR / Pelat Nomor
          </label>
          <input
            id="officerQrInput"
            type="text"
            className="text-input mono"
            value={qrInput}
            onChange={(e) => setQrInput(e.target.value)}
            placeholder="Contoh: B 4821 SYK"
            style={{ marginBottom: "14px" }}
          />

          <div className="form-grid-2">
            <button
              type="button"
              className="btn btn-green"
              onClick={() => verifyGateAction(qrInput, "Masuk")}
            >
              <LogIn size={15} />
              <span>Verifikasi Masuk</span>
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => verifyGateAction(qrInput, "Keluar")}
            >
              <LogOut size={15} />
              <span>Verifikasi Keluar</span>
            </button>
          </div>
        </article>

        <article className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Kendaraan Sedang Parkir</h2>
              <p className="card-sub">Daftar kendaraan aktif di area Kampus Viktor saat ini</p>
            </div>
            <span className="pill pill-blue">{totalActiveCount.toLocaleString("id-ID")} Aktif</span>
          </div>

          <div className="table-scroll">
            <table className="data-table" style={{ minWidth: "520px" }}>
              <thead>
                <tr>
                  <th>Nomor Polisi</th>
                  <th>Pemilik</th>
                  <th>Slot</th>
                  <th>Jam Masuk</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {activeParked.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center", color: "#64748b", padding: "24px" }}>
                      Tidak ada kendaraan dalam daftar antrean aktif saat ini.
                    </td>
                  </tr>
                ) : (
                  activeParked.map((item) => (
                    <tr key={item.id}>
                      <td className="mono cell-main">{item.plate}</td>
                      <td>{item.owner}</td>
                      <td className="mono" style={{ color: "#1d56e8", fontWeight: 700 }}>
                        {item.slot}
                      </td>
                      <td className="mono">{item.entryTime}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => verifyGateAction(item.plate, "Keluar")}
                        >
                          Catat Keluar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </PortalLayout>
  );
}
