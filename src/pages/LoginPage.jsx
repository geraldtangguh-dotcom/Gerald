import React, { useState } from "react";
import {
  Briefcase,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  LogIn,
  Shield,
  ShieldCheck,
  User,
} from "lucide-react";
import { BRAND } from "../assets/brandData";
import { useParking } from "../context/ParkingContext";

const ROLE_CARDS = [
  { id: "Admin", label: "Admin", icon: ShieldCheck, defaultUser: "admin.parkir@unpam.ac.id" },
  { id: "Mahasiswa", label: "Mahasiswa", icon: GraduationCap, defaultUser: "211011400421" },
  { id: "Petugas", label: "Petugas", icon: Briefcase, defaultUser: "PTG-VIKTOR-04" },
];

export default function LoginPage() {
  const { loginAs, notify } = useParking();
  const [selectedRole, setSelectedRole] = useState("Admin");
  const [identifier, setIdentifier] = useState("admin.parkir@unpam.ac.id");
  const [password, setPassword] = useState("UnpamSmart2026");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleRoleChange = (roleObj) => {
    setSelectedRole(roleObj.id);
    setIdentifier(roleObj.defaultUser);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      notify("Masukkan NIM/NIP/Username dan kata sandi terlebih dahulu.", "warning");
      return;
    }
    loginAs(selectedRole, identifier.trim());
  };

  return (
    <div className="login-page">
      {/* Left Hero Panel */}
      <section className="login-hero">
        <div className="login-brand-row">
          <div className="brand-square">P</div>
          <div>
            <div className="login-brand-title">{BRAND.appFullName}</div>
            <div className="login-brand-sub">{BRAND.institution}</div>
          </div>
        </div>

        <div className="login-hero-body">
          <div className="hero-badge">
            <Shield size={14} />
            <span>Sistem Informasi Parkir Digital</span>
          </div>
          <h1 className="login-hero-title">
            Kelola Parkir Kampus Lebih Tertib dan Real-Time
          </h1>
          <p className="login-hero-desc">
            Satu portal terpadu untuk memantau ketersediaan slot parkir Kampus Pusat dan Viktor,
            registrasi kendaraan QR Code, serta verifikasi gerbang oleh petugas keamanan.
          </p>

          <div className="login-hero-stats">
            <div>
              <div className="hero-stat-val">1.450</div>
              <div className="hero-stat-label">Total Kapasitas</div>
            </div>
            <div>
              <div className="hero-stat-val green">412</div>
              <div className="hero-stat-label">Slot Tersedia</div>
            </div>
            <div>
              <div className="hero-stat-val">4 Area</div>
              <div className="hero-stat-label">Zona Terpantau</div>
            </div>
          </div>
        </div>

        <div className="login-hero-footer">{BRAND.footerCredit}</div>
      </section>

      {/* Right Form Panel */}
      <section className="login-form-pane">
        <div className="login-card">
          <h2 className="login-card-title">Masuk ke Akun Anda</h2>
          <p className="login-card-sub">
            Pilih peran pengguna dan masukkan NIM, NIP, atau username resmi kampus.
          </p>

          <form onSubmit={handleSubmit}>
            <span className="field-label">Masuk Sebagai</span>
            <div className="role-selector-grid">
              {ROLE_CARDS.map((roleObj) => {
                const Icon = roleObj.icon;
                const active = selectedRole === roleObj.id;
                return (
                  <button
                    key={roleObj.id}
                    type="button"
                    className={`role-option ${active ? "active" : ""}`}
                    onClick={() => handleRoleChange(roleObj)}
                  >
                    <Icon size={18} />
                    <span>{roleObj.label}</span>
                  </button>
                );
              })}
            </div>

            <label htmlFor="loginIdentifier" className="field-label">
              NIM / NIP / Username
            </label>
            <div className="input-wrap">
              <User size={16} className="input-icon-left" />
              <input
                id="loginIdentifier"
                type="text"
                className="text-input has-left-icon"
                placeholder="Masukkan NIM, NIP, atau username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>

            <label htmlFor="loginPassword" className="field-label">
              Kata Sandi
            </label>
            <div className="input-wrap">
              <Lock size={16} className="input-icon-left" />
              <input
                id="loginPassword"
                type={showPassword ? "text" : "password"}
                className="text-input has-left-icon has-right-icon"
                placeholder="Masukkan kata sandi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="input-action-right"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Tampilkan atau sembunyikan kata sandi"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="login-options-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Ingat sesi saya</span>
              </label>
              <button
                type="button"
                className="link-btn"
                onClick={() =>
                  notify("Silakan hubungi UPT Sistem Informasi UNPAM untuk reset sandi.", "info")
                }
              >
                Lupa kata sandi?
              </button>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <LogIn size={16} />
              <span>Login</span>
            </button>
          </form>

          <div className="demo-portal-box">
            <div className="demo-portal-label">Akses langsung halaman demo sesuai peran:</div>
            <div className="demo-portal-pills">
              <button
                type="button"
                className="demo-pill-btn"
                onClick={() => loginAs("Admin", "admin.parkir@unpam.ac.id")}
              >
                Portal Admin
              </button>
              <button
                type="button"
                className="demo-pill-btn"
                onClick={() => loginAs("Petugas", "PTG-VIKTOR-04")}
              >
                Portal Petugas
              </button>
              <button
                type="button"
                className="demo-pill-btn"
                onClick={() => loginAs("Mahasiswa", "211011400421")}
              >
                Portal Mahasiswa
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
