import React, { useEffect, useMemo, useState } from "react";
import { PlusCircle } from "lucide-react";
import QrCodeGraphic from "../components/QrCodeGraphic";
import { useParking } from "../context/ParkingContext";
import PortalLayout from "../layouts/PortalLayout";

const PARKING_AREAS_BY_TYPE = {
  "Sepeda Motor": [
    "Area Parkir Motor — Kampus Viktor (Gedung A)",
    "Area Parkir Motor — Area Motor Belakang",
    "Area Parkir Motor — Kampus Pusat (Pamulang)",
  ],
  Mobil: [
    "Area Parkir Mobil — Kampus Viktor (Gedung A)",
    "Area Parkir Mobil — Kampus Pusat (Pamulang)",
    "Area Parkir Mobil — Area Belakang Kampus",
  ],
};

function getPreferredSlot(pool, areaText) {
  const areaKey = areaText.includes("Belakang")
    ? "Belakang"
    : areaText.includes("Pusat")
    ? "Pusat"
    : "Viktor";
  const matched = pool.find((s) => s.status === "Kosong" && s.area.includes(areaKey));
  return matched || pool.find((s) => s.status === "Kosong") || null;
}

export default function DashboardMahasiswaPage() {
  const {
    vehicles,
    motorSlots,
    mobilSlots,
    studentHistory,
    registerStudentVehicle,
  } = useParking();

  const [plate, setPlate] = useState("");
  const [vehicleType, setVehicleType] = useState("Sepeda Motor");
  const [parkingArea, setParkingArea] = useState(PARKING_AREAS_BY_TYPE["Sepeda Motor"][0]);
  const [slotCode, setSlotCode] = useState("M-01");
  const [brandModel, setBrandModel] = useState("");

  const activeStudentVehicle =
    vehicles.find((v) => v.nimNip === "211011400421") || vehicles[0];

  const areaOptions = PARKING_AREAS_BY_TYPE[vehicleType] || PARKING_AREAS_BY_TYPE["Sepeda Motor"];
  const slotPool = vehicleType === "Mobil" ? mobilSlots : motorSlots;
  const freeSlots = useMemo(
    () => slotPool.filter((s) => s.status === "Kosong"),
    [slotPool]
  );

  useEffect(() => {
    if (!freeSlots.some((s) => s.code === slotCode)) {
      const pref = getPreferredSlot(slotPool, parkingArea);
      setSlotCode(pref ? pref.code : "");
    }
  }, [freeSlots, slotPool, parkingArea, slotCode]);

  const handleVehicleTypeChange = (nextType) => {
    setVehicleType(nextType);
    const nextAreas = PARKING_AREAS_BY_TYPE[nextType] || PARKING_AREAS_BY_TYPE["Sepeda Motor"];
    const nextArea = nextAreas[0];
    setParkingArea(nextArea);
    const nextPool = nextType === "Mobil" ? mobilSlots : motorSlots;
    const pref = getPreferredSlot(nextPool, nextArea);
    setSlotCode(pref ? pref.code : "");
  };

  const handleParkingAreaChange = (nextArea) => {
    setParkingArea(nextArea);
    const pref = getPreferredSlot(slotPool, nextArea);
    setSlotCode(pref ? pref.code : "");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const ok = registerStudentVehicle({
      plate,
      type: vehicleType === "Mobil" ? "Mobil" : "Motor",
      parkingArea,
      slotCode,
      brandModel,
    });
    if (ok) {
      setPlate("");
      setBrandModel("");
    }
  };

  return (
    <PortalLayout>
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
            {(activeStudentVehicle?.area || activeStudentVehicle?.slot) && (
              <div style={{ fontSize: "0.74rem", color: "#1d56e8", fontWeight: 600, marginTop: "4px" }}>
                {activeStudentVehicle?.slot && activeStudentVehicle.slot !== "-"
                  ? `Slot ${activeStudentVehicle.slot} • `
                  : ""}
                {activeStudentVehicle?.area || ""}
              </div>
            )}
          </div>
        </article>

        <article className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <h2 className="card-title">Registrasi Kendaraan Baru</h2>
            <p className="card-sub">
              Daftarkan kendaraan pribadi Anda beserta area parkir dan nomor slot untuk mendapatkan QR Code resmi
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
                    onChange={(e) => handleVehicleTypeChange(e.target.value)}
                  >
                    <option value="Sepeda Motor">Sepeda Motor</option>
                    <option value="Mobil">Mobil</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-2" style={{ marginBottom: "14px" }}>
                <div>
                  <label htmlFor="studentParkingArea" className="field-label">
                    Area Parkir (Motor / Mobil)
                  </label>
                  <select
                    id="studentParkingArea"
                    className="text-input"
                    value={parkingArea}
                    onChange={(e) => handleParkingAreaChange(e.target.value)}
                  >
                    {areaOptions.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <label htmlFor="studentSlotCode" className="field-label">
                      Nomor Slot Parkir
                    </label>
                    <span className="mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "#1d56e8", marginBottom: "6px" }}>
                      {slotCode ? `Slot: ${slotCode}` : "Penuh"}
                    </span>
                  </div>
                  <select
                    id="studentSlotCode"
                    className="text-input mono"
                    value={slotCode}
                    onChange={(e) => setSlotCode(e.target.value)}
                  >
                    {freeSlots.length === 0 ? (
                      <option value="">Semua slot terisi</option>
                    ) : (
                      slotPool.map((s) => (
                        <option key={s.code} value={s.code} disabled={s.status !== "Kosong"}>
                          {s.code} — {s.status === "Kosong" ? `Kosong (${s.area})` : s.status}
                        </option>
                      ))
                    )}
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
