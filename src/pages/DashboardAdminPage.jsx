import React from "react";
import {
  ArrowRight,
  Bookmark,
  Car,
  CheckCircle2,
  LogIn,
  LogOut,
} from "lucide-react";
import { OCCUPANCY_HOURLY, WEEKLY_TRAFFIC } from "../assets/brandData";
import OccupancyBarChart from "../components/OccupancyBarChart";
import TrafficCompareChart from "../components/TrafficCompareChart";
import { useParking } from "../context/ParkingContext";
import AdminLayout from "../layouts/AdminLayout";

export default function DashboardAdminPage() {
  const { zonaASlots, historyLogs, cycleSlotStatus, setAdminPage, settings } = useParking();

  const initialFreeCount = 5;
  const currentFreeCount = zonaASlots.filter((s) => s.status === "Kosong").length;
  const deltaFree = currentFreeCount - initialFreeCount;

  const totalCap = settings.totalCapacity;
  const availSlots = 412 + deltaFree;
  const occupiedSlots = totalCap - availSlots;
  const availPct = ((availSlots / totalCap) * 100).toFixed(1).replace(".", ",");

  const latestActivities = historyLogs.slice(0, 4);

  return (
    <AdminLayout>
      {/* 5 KPI Cards */}
      <section className="kpi-grid-5">
        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Total Kapasitas Parkir</div>
              <div className="kpi-num">{totalCap.toLocaleString("id-ID")}</div>
            </div>
            <div className="kpi-icon-box kpi-icon-blue">P</div>
          </div>
          <div className="kpi-sub">
            {settings.motorCapacity.toLocaleString("id-ID")} Motor •{" "}
            {settings.mobilCapacity.toLocaleString("id-ID")} Mobil
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Slot Parkir Tersedia</div>
              <div className="kpi-num green">{availSlots}</div>
            </div>
            <div className="kpi-icon-box kpi-icon-green">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="kpi-sub green">{availPct}% ruang kosong aktif</div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Sedang Parkir</div>
              <div className="kpi-num blue">{occupiedSlots.toLocaleString("id-ID")}</div>
            </div>
            <div className="kpi-icon-box kpi-icon-blue">
              <Car size={18} />
            </div>
          </div>
          <div className="kpi-sub">764 Motor • 274 Mobil</div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Masuk Hari Ini</div>
              <div className="kpi-num">1.842</div>
            </div>
            <div className="kpi-icon-box kpi-icon-blue">
              <LogIn size={18} />
            </div>
          </div>
          <div className="kpi-sub green">+12% dibanding kemarin</div>
        </article>

        <article className="kpi-card">
          <div className="kpi-top">
            <div>
              <div className="kpi-label">Keluar Hari Ini</div>
              <div className="kpi-num">804</div>
            </div>
            <div className="kpi-icon-box kpi-icon-slate">
              <LogOut size={18} />
            </div>
          </div>
          <div className="kpi-sub">Terakhir keluar 14:28 WIB</div>
        </article>
      </section>

      {/* Charts Row */}
      <section className="grid-60-40">
        <article className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Statistik Okupansi Parkir Harian</h2>
              <p className="card-sub">
                Rata-rata kepadatan kendaraan per jam (06:00 - 21:00 WIB)
              </p>
            </div>
            <span className="pill pill-blue">Puncak: {settings.peakHours.replace(" WIB", "")}</span>
          </div>
          <OccupancyBarChart data={OCCUPANCY_HOURLY} />
        </article>

        <article className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Kendaraan Masuk &amp; Keluar</h2>
              <p className="card-sub">Perbandingan arus 6 hari kuliah terakhir</p>
            </div>
            <div className="legend-row">
              <span>
                <i className="dot dot-blue" />
                Masuk
              </span>
              <span>
                <i className="dot dot-green" />
                Keluar
              </span>
            </div>
          </div>
          <TrafficCompareChart data={WEEKLY_TRAFFIC} />
        </article>
      </section>

      {/* Bottom Row: Denah Zona A & Aktivitas Terbaru */}
      <section className="grid-60-40">
        <article className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Denah Parkir Kampus (Zona A – Gedung Viktor)</h2>
              <p className="card-sub">
                Status slot simulasi berdasarkan sensor &amp; pemindaian gerbang
              </p>
            </div>
            <button
              type="button"
              className="link-btn"
              onClick={() => setAdminPage("monitoring")}
              style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
            >
              <span>Lihat Semua Area</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="legend-strip">
            <div className="legend-row">
              <span>
                <i className="dot dot-green" />
                Kosong (Hijau)
              </span>
              <span>
                <i className="dot dot-red" />
                Terisi (Merah)
              </span>
              <span>
                <i className="dot dot-amber" />
                Dipesan (Kuning)
              </span>
            </div>
          </div>

          <div className="slot-grid-6">
            {zonaASlots.map((slot) => (
              <button
                key={slot.code}
                type="button"
                className={`slot-tile ${slot.status}`}
                onClick={() => cycleSlotStatus("zonaA", slot.code)}
                title={`Klik untuk ubah status slot ${slot.code}`}
              >
                <span className="slot-tile-code">{slot.code}</span>
                <span className="slot-tile-status">{slot.status}</span>
              </button>
            ))}
          </div>
        </article>

        <article className="card">
          <div className="card-head">
            <h2 className="card-title">Aktivitas Parkir Terbaru</h2>
            <button type="button" className="link-btn" onClick={() => setAdminPage("riwayat")}>
              Semua Riwayat
            </button>
          </div>

          <div className="activity-list">
            {latestActivities.map((item) => {
              const isMasuk = item.activity === "Masuk";
              const isDipesan = item.activity === "Dipesan";
              return (
                <div key={item.id} className="activity-item">
                  <div className="activity-left">
                    <div
                      className={`activity-icon ${
                        isMasuk
                          ? "kpi-icon-green"
                          : isDipesan
                          ? "pill-amber"
                          : "kpi-icon-slate"
                      }`}
                    >
                      {isMasuk ? (
                        <LogIn size={16} />
                      ) : isDipesan ? (
                        <Bookmark size={16} />
                      ) : (
                        <LogOut size={16} />
                      )}
                    </div>
                    <div>
                      <div className="activity-plate mono">{item.plate}</div>
                      <div className="activity-sub">{item.subtext}</div>
                    </div>
                  </div>
                  <div className="activity-right">
                    <span
                      className={`pill ${
                        isMasuk ? "pill-green" : isDipesan ? "pill-amber" : "pill-blue"
                      }`}
                    >
                      {item.activity}
                    </span>
                    <div className="activity-time mono">{item.timeOnly}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>
    </AdminLayout>
  );
}
