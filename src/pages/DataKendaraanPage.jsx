import React, { useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import VehicleModal from "../components/VehicleModal";
import { useParking } from "../context/ParkingContext";
import AdminLayout from "../layouts/AdminLayout";

export default function DataKendaraanPage() {
  const { vehicles, addVehicle, updateVehicle, deleteVehicle } = useParking();

  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("Semua");
  const [modalState, setModalState] = useState({ mode: null, vehicle: null });

  const filtered = vehicles.filter((v) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      v.plate.toLowerCase().includes(q) ||
      v.owner.toLowerCase().includes(q) ||
      v.nimNip.toLowerCase().includes(q);
    const matchesRole = roleFilter === "Semua" || v.role === roleFilter;
    return matchesQuery && matchesRole;
  });

  const handleSave = (form) => {
    if (modalState.mode === "add") {
      addVehicle(form);
    } else if (modalState.mode === "edit" && modalState.vehicle) {
      updateVehicle(modalState.vehicle.id, form);
    }
  };

  return (
    <AdminLayout
      headerActions={
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setModalState({ mode: "add", vehicle: null })}
        >
          <Plus size={16} />
          <span>Tambah Kendaraan</span>
        </button>
      }
    >
      {/* Search & Filter */}
      <section className="card">
        <div className="filter-bar">
          <div className="input-wrap" style={{ flex: "1 1 320px", marginBottom: 0 }}>
            <Search size={16} className="input-icon-left" />
            <input
              type="text"
              className="text-input has-left-icon"
              placeholder="Cari nopol, nama pemilik, atau NIM/NIP..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="text-input"
            style={{ width: "210px" }}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            aria-label="Filter status pemilik"
          >
            <option value="Semua">Semua Status Pemilik</option>
            <option value="Mahasiswa">Mahasiswa</option>
            <option value="Dosen">Dosen</option>
            <option value="Staf">Staf</option>
          </select>
        </div>
      </section>

      {/* Table */}
      <section className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nomor Polisi</th>
                <th>Nama Pemilik</th>
                <th>NIM / NIP</th>
                <th>Jenis</th>
                <th>Waktu Masuk / Keluar</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", color: "#64748b", padding: "28px" }}>
                    Tidak ada kendaraan yang sesuai filter pencarian.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="mono cell-main">{item.plate}</span>
                    </td>
                    <td>
                      <div className="cell-main">{item.owner}</div>
                      <div className="cell-sub">{item.role}</div>
                    </td>
                    <td className="mono">{item.nimNip}</td>
                    <td>
                      {item.type} - {item.brandModel}
                    </td>
                    <td>{item.timeText}</td>
                    <td>
                      <span
                        className={`pill ${
                          item.status === "Sedang Parkir" ? "pill-green" : "pill-slate"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-btn-group">
                        <button
                          type="button"
                          className="icon-action-btn"
                          title="Lihat QR Code Kendaraan"
                          onClick={() => setModalState({ mode: "qr", vehicle: item })}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn"
                          title="Edit Kendaraan"
                          onClick={() => setModalState({ mode: "edit", vehicle: item })}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn danger"
                          title="Hapus Kendaraan"
                          onClick={() => deleteVehicle(item.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <VehicleModal
        mode={modalState.mode}
        vehicle={modalState.vehicle}
        onClose={() => setModalState({ mode: null, vehicle: null })}
        onSave={handleSave}
      />
    </AdminLayout>
  );
}
