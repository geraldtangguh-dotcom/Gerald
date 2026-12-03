import React, { useState } from "react";
import { Check, Search } from "lucide-react";
import { useParking } from "../context/ParkingContext";
import AdminLayout from "../layouts/AdminLayout";

export default function DataPenggunaPage() {
  const { users, permissions, togglePermission } = useParking();
  const [roleTab, setRoleTab] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");

  const tabs = [
    { id: "Semua", label: `Semua (${users.length})` },
    { id: "Mahasiswa", label: "Mahasiswa" },
    { id: "Dosen & Staf", label: "Dosen & Staf" },
    { id: "Petugas", label: "Petugas Parkir" },
  ];

  const filteredUsers = users.filter((u) => {
    const matchesTab = roleTab === "Semua" || u.role === roleTab;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.identifier.toLowerCase().includes(q) ||
      u.unit.toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  return (
    <AdminLayout>
      {/* Tabs + Search */}
      <div className="filter-bar">
        <div className="tab-pills">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-pill ${roleTab === tab.id ? "active" : ""}`}
              onClick={() => setRoleTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="input-wrap" style={{ width: "260px", marginBottom: 0 }}>
          <Search size={15} className="input-icon-left" />
          <input
            type="text"
            className="text-input has-left-icon"
            style={{ height: "36px" }}
            placeholder="Cari nama atau NIM/NIP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Users Table */}
      <section className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Lengkap</th>
                <th>NIM / NIP / ID</th>
                <th>Peran</th>
                <th>Unit / Fakultas</th>
                <th>Status Akun</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className="cell-main">{user.name}</td>
                  <td className="mono">{user.identifier}</td>
                  <td>
                    <span className="pill pill-blue">{user.role}</span>
                  </td>
                  <td>{user.unit}</td>
                  <td>
                    <span className="pill pill-green">{user.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Role Permissions */}
      <section className="card">
        <div className="card-head">
          <div>
            <h2 className="card-title">Pengaturan Hak Akses Pengguna</h2>
            <p className="card-sub">
              Atur izin fitur untuk masing-masing peran di SMART PARKIR UNPAM
            </p>
          </div>
        </div>

        <div className="perm-grid">
          {Object.entries(permissions).map(([groupName, items]) => (
            <div key={groupName} className="perm-box">
              <h3 className="perm-box-title">{groupName}</h3>
              {items.map((perm) => (
                <div
                  key={perm.key}
                  className="perm-row"
                  role="checkbox"
                  aria-checked={perm.enabled}
                  tabIndex={0}
                  onClick={() => togglePermission(groupName, perm.key)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      togglePermission(groupName, perm.key);
                    }
                  }}
                >
                  <span>{perm.label}</span>
                  <span className={`perm-check ${perm.enabled ? "checked" : ""}`}>
                    {perm.enabled && <Check size={12} />}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </AdminLayout>
  );
}
