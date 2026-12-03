import React from "react";
import { FileSpreadsheet, FileText } from "lucide-react";
import { OCCUPANCY_HOURLY, WEEKLY_TRAFFIC } from "../assets/brandData";
import OccupancyBarChart from "../components/OccupancyBarChart";
import TrafficCompareChart from "../components/TrafficCompareChart";
import { useParking } from "../context/ParkingContext";
import AdminLayout from "../layouts/AdminLayout";

const ZONE_REPORT_ROWS = [
  { area: "Kampus Viktor — Gedung A (Motor)", capacity: 620, peakAvg: "92%", dailyVisits: 980 },
  { area: "Kampus Viktor — Area Motor Belakang", capacity: 210, peakAvg: "84%", dailyVisits: 340 },
  { area: "Kampus Viktor — Zona Mobil & Dosen", capacity: 240, peakAvg: "76%", dailyVisits: 280 },
  { area: "Kampus Pusat — Pamulang Barat", capacity: 380, peakAvg: "71%", dailyVisits: 465 },
];

export default function LaporanPage() {
  const { historyLogs, vehicles, notify } = useParking();

  const handleDownloadCsv = () => {
    const header = "Area Parkir,Kapasitas,Rata-rata Puncak,Total Kunjungan Harian\n";
    const body = ZONE_REPORT_ROWS.map(
      (r) => `"${r.area}",${r.capacity},"${r.peakAvg}",${r.dailyVisits}`
    ).join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan-utilisasi-parkir-unpam.csv";
    a.click();
    URL.revokeObjectURL(url);
    notify("Laporan analitik parkir berhasil diekspor ke CSV.", "success");
  };

  const handlePrint = () => {
    notify("Membuka pratinjau cetak / PDF laporan parkir...", "info");
    window.print();
  };

  return (
    <AdminLayout
      headerActions={
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-outline-red" onClick={handlePrint}>
            <FileText size={15} />
            <span>Cetak / PDF</span>
          </button>
          <button type="button" className="btn btn-green" onClick={handleDownloadCsv}>
            <FileSpreadsheet size={15} />
            <span>Unduh CSV</span>
          </button>
        </div>
      }
    >
      <section className="kpi-grid-3">
        <article className="kpi-card">
          <div className="kpi-label">Total Kunjungan Mingguan</div>
          <div className="kpi-num">10.280</div>
          <div className="kpi-sub green">Rata-rata 1.713 kendaraan/hari</div>
        </article>
        <article className="kpi-card">
          <div className="kpi-label">Kendaraan Terdaftar Aktif</div>
          <div className="kpi-num blue">{vehicles.length}</div>
          <div className="kpi-sub">Data terverifikasi QR Code</div>
        </article>
        <article className="kpi-card">
          <div className="kpi-label">Log Gerbang Tercatat</div>
          <div className="kpi-num">{historyLogs.length}</div>
          <div className="kpi-sub">Tersedia untuk audit &amp; ekspor</div>
        </article>
      </section>

      <section className="grid-60-40">
        <article className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Tren Okupansi Jam Sibuk</h2>
              <p className="card-sub">Rekapitulasi kepadatan rata-rata kampus per jam</p>
            </div>
            <span className="pill pill-blue">Data Simulasi</span>
          </div>
          <OccupancyBarChart data={OCCUPANCY_HOURLY} />
        </article>

        <article className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Arus Harian (Senin – Sabtu)</h2>
              <p className="card-sub">Perbandingan kendaraan masuk vs keluar</p>
            </div>
          </div>
          <TrafficCompareChart data={WEEKLY_TRAFFIC} />
        </article>
      </section>

      <section className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "18px 20px 10px" }}>
          <h2 className="card-title">Rekapitulasi Utilisasi per Zona Parkir</h2>
          <p className="card-sub">Ringkasan beban kapasitas pada Kampus Viktor dan Kampus Pusat</p>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Area Parkir</th>
                <th>Kapasitas Slot</th>
                <th>Rata-rata Jam Puncak</th>
                <th>Kunjungan Harian</th>
              </tr>
            </thead>
            <tbody>
              {ZONE_REPORT_ROWS.map((row) => (
                <tr key={row.area}>
                  <td className="cell-main">{row.area}</td>
                  <td className="mono">{row.capacity}</td>
                  <td>
                    <span className="pill pill-blue">{row.peakAvg}</span>
                  </td>
                  <td className="mono">{row.dailyVisits} kendaraan</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}
