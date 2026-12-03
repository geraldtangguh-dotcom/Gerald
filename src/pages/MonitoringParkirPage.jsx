import React, { useState } from "react";
import { Bike, Car, RefreshCw, Search } from "lucide-react";
import { useParking } from "../context/ParkingContext";
import AdminLayout from "../layouts/AdminLayout";

export default function MonitoringParkirPage() {
  const { motorSlots, mobilSlots, cycleSlotStatus, notify } = useParking();

  const [slotSearch, setSlotSearch] = useState("");
  const [areaFilter, setAreaFilter] = useState("Semua Area UNPAM");
  const [vehicleFilter, setVehicleFilter] = useState("Motor & Mobil");
  const [lastUpdated, setLastUpdated] = useState("14:32:10");

  const filterSlot = (slot) => {
    const matchesSearch =
      !slotSearch.trim() ||
      slot.code.toLowerCase().includes(slotSearch.trim().toLowerCase()) ||
      (slot.plate && slot.plate.toLowerCase().includes(slotSearch.trim().toLowerCase()));
    const matchesArea = areaFilter === "Semua Area UNPAM" || slot.area === areaFilter;
    return matchesSearch && matchesArea;
  };

  const visibleMotor = vehicleFilter === "Mobil" ? [] : motorSlots.filter(filterSlot);
  const visibleMobil = vehicleFilter === "Motor" ? [] : mobilSlots.filter(filterSlot);

  const allShown = [...visibleMotor, ...visibleMobil];
  const emptyCount = allShown.filter((s) => s.status === "Kosong").length;
  const busyCount = allShown.filter((s) => s.status === "Terisi").length;
  const bookedCount = allShown.filter((s) => s.status === "Dipesan").length;

  const handleRefresh = () => {
    const now = new Date();
    setLastUpdated(now.toTimeString().slice(0, 8));
    notify("Status slot parkir berhasil diperbarui (data simulasi).", "success");
  };

  return (
    <AdminLayout
      headerActions={
        <span className="pill pill-green mono">
          <RefreshCw size={12} />
          <span>Simulasi • {lastUpdated}</span>
        </span>
      }
    >
      {/* Filter Card */}
      <section className="card">
        <div className="filter-grid-4">
          <div>
            <label className="field-label">Cari Nomor Slot</label>
            <div className="input-wrap" style={{ marginBottom: 0 }}>
              <Search size={16} className="input-icon-left" />
              <input
                type="text"
                className="text-input has-left-icon"
                placeholder="Contoh: M-04 atau C-02"
                value={slotSearch}
                onChange={(e) => setSlotSearch(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="field-label">Area Parkir</label>
            <select
              className="text-input"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
            >
              <option value="Semua Area UNPAM">Semua Area UNPAM</option>
              <option value="Kampus Viktor">Kampus Viktor</option>
              <option value="Kampus Pusat">Kampus Pusat</option>
              <option value="Area Motor Belakang">Area Motor Belakang</option>
            </select>
          </div>

          <div>
            <label className="field-label">Jenis Kendaraan</label>
            <select
              className="text-input"
              value={vehicleFilter}
              onChange={(e) => setVehicleFilter(e.target.value)}
            >
              <option value="Motor & Mobil">Motor &amp; Mobil</option>
              <option value="Motor">Motor</option>
              <option value="Mobil">Mobil</option>
            </select>
          </div>

          <button type="button" className="btn btn-primary" style={{ height: "42px" }} onClick={handleRefresh}>
            <RefreshCw size={15} />
            <span>Perbarui Status</span>
          </button>
        </div>
      </section>

      {/* Legend Strip */}
      <section className="card" style={{ padding: "12px 18px" }}>
        <div className="legend-strip" style={{ marginBottom: 0, border: "none", background: "transparent", padding: 0 }}>
          <div className="legend-row">
            <span>
              <i className="dot dot-green" />
              Kosong ({emptyCount})
            </span>
            <span>
              <i className="dot dot-red" />
              Terisi ({busyCount})
            </span>
            <span>
              <i className="dot dot-amber" />
              Dipesan ({bookedCount})
            </span>
          </div>
          <span style={{ fontSize: "0.76rem", color: "#64748b" }}>
            Klik slot mana saja untuk simulasi perubahan status
          </span>
        </div>
      </section>

      {/* Motor & Mobil Slot Panels */}
      <section className="grid-2-equal">
        {vehicleFilter !== "Mobil" && (
          <article className="card">
            <div className="card-head">
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div className="kpi-icon-box kpi-icon-blue">
                  <Bike size={18} />
                </div>
                <div>
                  <h2 className="card-title">Area Parkir Motor</h2>
                  <p className="card-sub">Kampus Viktor &amp; Kampus Pusat • Kode Slot M</p>
                </div>
              </div>
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#475569" }}>
                {visibleMotor.length} Slot
              </span>
            </div>

            <div className="slot-grid-4">
              {visibleMotor.map((slot) => (
                <button
                  key={slot.code}
                  type="button"
                  className={`slot-tile ${slot.status}`}
                  onClick={() => cycleSlotStatus("motor", slot.code)}
                >
                  <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                    <span className="slot-tile-code">{slot.code}</span>
                    <span className="slot-tile-status">{slot.status}</span>
                  </div>
                  <span className="slot-tile-plate">
                    {slot.status === "Kosong" ? "Siap pakai" : slot.plate}
                  </span>
                </button>
              ))}
            </div>
          </article>
        )}

        {vehicleFilter !== "Motor" && (
          <article className="card">
            <div className="card-head">
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div className="kpi-icon-box kpi-icon-blue">
                  <Car size={18} />
                </div>
                <div>
                  <h2 className="card-title">Area Parkir Mobil</h2>
                  <p className="card-sub">Zona Dosen, Staf &amp; Mahasiswa • Kode Slot C</p>
                </div>
              </div>
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#475569" }}>
                {visibleMobil.length} Slot
              </span>
            </div>

            <div className="slot-grid-4">
              {visibleMobil.map((slot) => (
                <button
                  key={slot.code}
                  type="button"
                  className={`slot-tile ${slot.status}`}
                  onClick={() => cycleSlotStatus("mobil", slot.code)}
                >
                  <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                    <span className="slot-tile-code">{slot.code}</span>
                    <span className="slot-tile-status">{slot.status}</span>
                  </div>
                  <span className="slot-tile-plate">
                    {slot.status === "Kosong" ? "Siap pakai" : slot.plate}
                  </span>
                </button>
              ))}
            </div>
          </article>
        )}
      </section>
    </AdminLayout>
  );
}
