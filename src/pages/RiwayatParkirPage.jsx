import React, { useState } from "react";
import { FileSpreadsheet, FileText, Search } from "lucide-react";
import { useParking } from "../context/ParkingContext";
import AdminLayout from "../layouts/AdminLayout";

export default function RiwayatParkirPage() {
  const { historyLogs, notify } = useParking();

  const [query, setQuery] = useState("");
  const [fromDate, setFromDate] = useState("2026-12-01");
  const [toDate, setToDate] = useState("2026-12-03");
  const [areaFilter, setAreaFilter] = useState("Semua Area");

  const filtered = historyLogs.filter((row) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || row.plate.toLowerCase().includes(q) || row.owner.toLowerCase().includes(q);
    const matchesArea = areaFilter === "Semua Area" || row.area === areaFilter;
    const matchesFrom = !fromDate || row.date >= fromDate;
    const matchesTo = !toDate || row.date <= toDate;
    return matchesQuery && matchesArea && matchesFrom && matchesTo;
  });

  const handleExportCsv = () => {
    const header = "Tanggal & Jam,Nomor Polisi,Nama Pemilik,Area Parkir,Aktivitas,Petugas Gerbang\n";
    const rows = filtered
      .map(
        (r) =>
          `"${r.dateTime}","${r.plate}","${r.owner}","${r.area}","${r.activity}","${r.officer}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "riwayat-parkir-unpam.csv";
    link.click();
    URL.revokeObjectURL(url);
    notify("Riwayat parkir berhasil diekspor ke file Excel/CSV.", "success");
  };

  const handleExportPdf = () => {
    notify("Menyiapkan tampilan cetak / PDF riwayat parkir...", "info");
    window.print();
  };

  return (
    <AdminLayout
      headerActions={
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-outline-red" onClick={handleExportPdf}>
            <FileText size={15} />
            <span>Ekspor PDF</span>
          </button>
          <button type="button" className="btn btn-green" onClick={handleExportCsv}>
            <FileSpreadsheet size={15} />
            <span>Ekspor Excel</span>
          </button>
        </div>
      }
    >
      {/* Filters */}
      <section className="card">
        <div className="filter-grid-history">
          <div>
            <label className="field-label">Cari Nopol / Pemilik</label>
            <div className="input-wrap" style={{ marginBottom: 0 }}>
              <Search size={16} className="input-icon-left" />
              <input
                type="text"
                className="text-input has-left-icon"
                placeholder="B 4821 SYK atau nama..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="field-label">Dari Tanggal</label>
            <input
              type="date"
              className="text-input"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div>
            <label className="field-label">Sampai Tanggal</label>
            <input
              type="date"
              className="text-input"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <div>
            <label className="field-label">Area Parkir</label>
            <select
              className="text-input"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
            >
              <option value="Semua Area">Semua Area</option>
              <option value="Kampus Viktor">Kampus Viktor</option>
              <option value="Kampus Pusat">Kampus Pusat</option>
              <option value="Zona Dosen A">Zona Dosen A</option>
            </select>
          </div>
        </div>
      </section>

      {/* History Table */}
      <section className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tanggal &amp; Jam</th>
                <th>Nomor Polisi</th>
                <th>Nama Pemilik</th>
                <th>Area Parkir</th>
                <th>Aktivitas</th>
                <th>Petugas Gerbang</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", color: "#64748b", padding: "28px" }}>
                    Belum ada catatan riwayat pada rentang filter ini.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id}>
                    <td className="mono">{row.dateTime}</td>
                    <td>
                      <span className="mono cell-main">{row.plate}</span>
                    </td>
                    <td className="cell-main">{row.owner}</td>
                    <td>{row.area}</td>
                    <td>
                      <span
                        className={`pill ${
                          row.activity === "Masuk" ? "pill-green" : "pill-blue"
                        }`}
                      >
                        {row.activity}
                      </span>
                    </td>
                    <td>{row.officer}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}
