import React, { useState } from "react";
import { Eye, EyeOff, GraduationCap, Lock, LogIn, Shield, User } from "lucide-react";
import { BRAND } from "../assets/brandData";
import { useParking } from "../context/ParkingContext";

export default function LoginPage() {
  const { loginAs, notify } = useParking();
  const [identifier, setIdentifier] = useState("211011400421");
  const [password, setPassword] = useState("UnpamSmart2026");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      notify("Masukkan NIM mahasiswa dan kata sandi terlebih dahulu.", "warning");
      return;
    }
    loginAs("Mahasiswa", identifier.trim());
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
            <span>Sistem Informasi Parkir Mahasiswa</span>
          </div>
          <h1 className="login-hero-title">
            Pantau Parkir Kampus Lebih Tertib dan Cepat
          </h1>
          <p className="login-hero-desc">
            Portal khusus mahasiswa untuk memantau ketersediaan slot parkir Kampus Pusat,
            Kampus Viktor, dan Area Motor Belakang, serta registrasi kendaraan QR Code
            sebelum tiba di kampus.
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
          <h2 className="login-card-title">Masuk ke Akun Mahasiswa</h2>
          <p className="login-card-sub">
            Masukkan NIM dan kata sandi mahasiswa resmi Universitas Pamulang.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="loginIdentifier" className="field-label">
              NIM Mahasiswa
            </label>
            <div className="input-wrap">
              <User size={16} className="input-icon-left" />
              <input
                id="loginIdentifier"
                type="text"
                className="text-input has-left-icon mono"
                placeholder="Contoh: 211011400421"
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
                  notify("Silakan hubungi bagian Kemahasiswaan / UPT SI UNPAM untuk reset sandi.", "info")
                }
              >
                Lupa kata sandi?
              </button>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <LogIn size={16} />
              <span>Login Mahasiswa</span>
            </button>
          </form>

          <div className="demo-portal-box">
            <div className="demo-portal-label">Akses cepat demo khusus mahasiswa:</div>
            <div className="demo-portal-pills">
              <button
                type="button"
                className="demo-pill-btn"
                onClick={() => loginAs("Mahasiswa", identifier.trim() || "211011400421")}
                style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                <GraduationCap size={14} />
                <span>Portal Mahasiswa</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
