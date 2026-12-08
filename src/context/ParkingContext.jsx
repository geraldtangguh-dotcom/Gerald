import React, { createContext, useContext, useState } from "react";
import {
  INITIAL_ACTIVE_PARKED,
  INITIAL_DASHBOARD_ZONA_A,
  INITIAL_HISTORY,
  INITIAL_MONITORING_MOBIL,
  INITIAL_MONITORING_MOTOR,
  INITIAL_PERMISSIONS,
  INITIAL_STUDENT_HISTORY,
  INITIAL_USERS,
  INITIAL_VEHICLES,
} from "../assets/brandData";

const ParkingContext = createContext(null);

export function ParkingProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeRole, setActiveRole] = useState("Mahasiswa");
  const [adminPage, setAdminPage] = useState("dashboard");

  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [zonaASlots, setZonaASlots] = useState(INITIAL_DASHBOARD_ZONA_A);
  const [motorSlots, setMotorSlots] = useState(INITIAL_MONITORING_MOTOR);
  const [mobilSlots, setMobilSlots] = useState(INITIAL_MONITORING_MOBIL);
  const [historyLogs, setHistoryLogs] = useState(INITIAL_HISTORY);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [permissions, setPermissions] = useState(INITIAL_PERMISSIONS);
  const [activeParked, setActiveParked] = useState(INITIAL_ACTIVE_PARKED);
  const [studentHistory, setStudentHistory] = useState(INITIAL_STUDENT_HISTORY);

  const [settings, setSettings] = useState({
    campusName: "Universitas Pamulang (Pusat & Viktor)",
    totalCapacity: 1450,
    motorCapacity: 1050,
    mobilCapacity: 400,
    peakHours: "10:00 - 13:00 WIB",
    sensorThresholdCm: 30,
    autoQrVerify: true,
    reservationEnabled: true,
    notifyCapacityAlert: true,
  });

  const [toasts, setToasts] = useState([]);

  const notify = (message, type = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const loginAs = (role, identifier) => {
    setActiveRole(role);
    setIsAuthenticated(true);
    if (role === "Admin") {
      setAdminPage("dashboard");
    }
    notify(`Berhasil masuk sebagai ${role}${identifier ? ` (${identifier})` : ""}.`, "success");
  };

  const switchRole = (role) => {
    setActiveRole(role);
    setIsAuthenticated(true);
    if (role === "Admin") {
      setAdminPage("dashboard");
    }
    notify(`Beralih ke tampilan portal ${role}.`, "info");
  };

  const logout = () => {
    setIsAuthenticated(false);
    notify("Anda telah keluar dari sistem.", "info");
  };

  const cycleSlotStatus = (group, code) => {
    const nextMap = { Kosong: "Terisi", Terisi: "Dipesan", Dipesan: "Kosong" };
    const updater = (list) =>
      list.map((slot) => {
        if (slot.code !== code) return slot;
        const nextStatus = nextMap[slot.status] || "Kosong";
        notify(`Slot ${code} diperbarui menjadi ${nextStatus}.`, "success");
        return {
          ...slot,
          status: nextStatus,
          plate: nextStatus === "Kosong" ? "" : slot.plate || "B 4821 SYK",
        };
      });

    if (group === "zonaA") setZonaASlots(updater);
    if (group === "motor") setMotorSlots(updater);
    if (group === "mobil") setMobilSlots(updater);
  };

  const addVehicle = (payload) => {
    const newItem = {
      id: `veh-${Date.now()}`,
      plate: payload.plate.toUpperCase(),
      owner: payload.owner,
      role: payload.role,
      nimNip: payload.nimNip,
      type: payload.type,
      brandModel: payload.brandModel,
      timeText: payload.status === "Sedang Parkir" ? "Masuk Baru" : "Terdaftar",
      status: payload.status || "Keluar",
      slot: payload.slot || "-",
      area: payload.area || "Kampus Viktor",
    };
    setVehicles((prev) => [newItem, ...prev]);
    notify(`Kendaraan ${newItem.plate} berhasil ditambahkan.`, "success");
    return newItem;
  };

  const updateVehicle = (id, payload) => {
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              ...payload,
              plate: payload.plate.toUpperCase(),
            }
          : v
      )
    );
    notify(`Data kendaraan ${payload.plate.toUpperCase()} diperbarui.`, "success");
  };

  const deleteVehicle = (id) => {
    const target = vehicles.find((v) => v.id === id);
    setVehicles((prev) => prev.filter((v) => v.id !== id));
    notify(`Data kendaraan ${target?.plate || ""} dihapus.`, "warning");
  };

  const verifyGateAction = (plateInput, actionType) => {
    const cleanPlate = plateInput.trim().toUpperCase();
    if (!cleanPlate) {
      notify("Masukkan kode QR atau pelat nomor terlebih dahulu.", "warning");
      return;
    }

    const now = new Date();
    const hhmm = now.toTimeString().slice(0, 5);
    const matchedVehicle = vehicles.find((v) => v.plate.toUpperCase() === cleanPlate);
    const ownerName = matchedVehicle?.owner || "Pengguna Terdaftar";

    if (actionType === "Masuk") {
      const freeMotor = motorSlots.find((s) => s.status === "Kosong");
      const freeMobil = mobilSlots.find((s) => s.status === "Kosong");
      const assignedSlot =
        matchedVehicle?.type === "Mobil"
          ? freeMobil?.code || "C-02"
          : freeMotor?.code || "M-01";

      if (activeParked.some((p) => p.plate === cleanPlate)) {
        notify(`Kendaraan ${cleanPlate} sudah tercatat sedang parkir.`, "warning");
        return;
      }

      setActiveParked((prev) => [
        {
          id: `act-${Date.now()}`,
          plate: cleanPlate,
          owner: ownerName,
          slot: assignedSlot,
          entryTime: `${hhmm} WIB`,
        },
        ...prev,
      ]);

      setVehicles((prev) =>
        prev.map((v) =>
          v.plate === cleanPlate
            ? { ...v, status: "Sedang Parkir", timeText: `Masuk ${hhmm}`, slot: assignedSlot }
            : v
        )
      );

      setHistoryLogs((prev) => [
        {
          id: `his-${Date.now()}`,
          dateTime: `2026-12-03 • ${hhmm} WIB`,
          date: "2026-12-03",
          plate: cleanPlate,
          owner: ownerName,
          area: "Kampus Viktor",
          activity: "Masuk",
          officer: "A. Suryana",
          subtext: `${ownerName} • Gerbang Viktor`,
          timeOnly: hhmm,
        },
        ...prev,
      ]);

      notify(`Verifikasi Masuk berhasil: ${cleanPlate} ditempatkan di slot ${assignedSlot}.`, "success");
    } else {
      setActiveParked((prev) => prev.filter((p) => p.plate !== cleanPlate));
      setVehicles((prev) =>
        prev.map((v) =>
          v.plate === cleanPlate
            ? { ...v, status: "Keluar", timeText: `Keluar ${hhmm}`, slot: "-" }
            : v
        )
      );
      setHistoryLogs((prev) => [
        {
          id: `his-${Date.now()}`,
          dateTime: `2026-12-03 • ${hhmm} WIB`,
          date: "2026-12-03",
          plate: cleanPlate,
          owner: ownerName,
          area: "Kampus Viktor",
          activity: "Keluar",
          officer: "A. Suryana",
          subtext: `${ownerName} • Gerbang Viktor`,
          timeOnly: hhmm,
        },
        ...prev,
      ]);
      notify(`Verifikasi Keluar berhasil untuk ${cleanPlate}.`, "success");
    }
  };

  const togglePermission = (roleGroup, key) => {
    setPermissions((prev) => ({
      ...prev,
      [roleGroup]: prev[roleGroup].map((item) =>
        item.key === key ? { ...item, enabled: !item.enabled } : item
      ),
    }));
    notify(`Hak akses ${roleGroup} diperbarui.`, "info");
  };

  const registerStudentVehicle = ({ plate, type, parkingArea, slotCode, brandModel }) => {
    const cleanPlate = plate.trim().toUpperCase();
    if (!cleanPlate || !brandModel.trim()) {
      notify("Lengkapi Nomor Polisi dan Merk & Tipe Kendaraan.", "warning");
      return false;
    }
    if (!slotCode) {
      notify("Pilih nomor slot parkir yang tersedia terlebih dahulu.", "warning");
      return false;
    }
    const chosenArea = parkingArea || "Area Parkir Motor — Kampus Viktor (Gedung A)";
    if (type === "Mobil") {
      setMobilSlots((prev) =>
        prev.map((s) =>
          s.code === slotCode ? { ...s, status: "Dipesan", plate: cleanPlate } : s
        )
      );
    } else {
      setMotorSlots((prev) =>
        prev.map((s) =>
          s.code === slotCode ? { ...s, status: "Dipesan", plate: cleanPlate } : s
        )
      );
    }
    addVehicle({
      plate: cleanPlate,
      owner: "Rizky Ramadhan",
      role: "Mahasiswa",
      nimNip: "211011400421",
      type: type === "Mobil" ? "Mobil" : "Motor",
      brandModel: brandModel.trim(),
      area: chosenArea,
      slot: slotCode,
      status: "Keluar",
    });
    setStudentHistory((prev) => [
      {
        id: `st-${Date.now()}`,
        date: "2026-12-08",
        area: chosenArea,
        slot: slotCode,
        entry: "-",
        exit: "QR Aktif",
        active: false,
      },
      ...prev,
    ]);
    notify(`Slot ${slotCode} berhasil ditetapkan untuk ${cleanPlate}.`, "success");
    return true;
  };

  const updateSettings = (nextSettings) => {
    setSettings(nextSettings);
    notify("Pengaturan sistem SMART PARKIR UNPAM berhasil disimpan.", "success");
  };

  return (
    <ParkingContext.Provider
      value={{
        isAuthenticated,
        activeRole,
        adminPage,
        setAdminPage,
        vehicles,
        zonaASlots,
        motorSlots,
        mobilSlots,
        historyLogs,
        users,
        permissions,
        activeParked,
        studentHistory,
        settings,
        toasts,
        notify,
        dismissToast,
        loginAs,
        switchRole,
        logout,
        cycleSlotStatus,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        verifyGateAction,
        togglePermission,
        registerStudentVehicle,
        updateSettings,
      }}
    >
      {children}
    </ParkingContext.Provider>
  );
}

export function useParking() {
  const ctx = useContext(ParkingContext);
  if (!ctx) throw new Error("useParking must be used inside ParkingProvider");
  return ctx;
}
