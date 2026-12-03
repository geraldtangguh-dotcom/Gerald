# Smart Parking Kampus — Sistem Informasi & Prototype Pendeteksi Slot Parkir

Dokumentasi dan analisis studi kasus mengenai permasalahan pencarian tempat parkir di lingkungan kampus beserta rancangan solusi berbasis *Design Thinking* dan prototype perangkat keras menggunakan **Arduino Uno R3** dan **sensor ultrasonik HC-SR04**.

---


## 1. Latar Belakang & Rumusan Masalah

Keterbatasan lahan parkir kampus yang tidak sebanding dengan pertumbuhan jumlah kendaraan mahasiswa sering menyebabkan kepadatan pada jam sibuk (pagi hari/menjelang kuliah). Mahasiswa kerap harus berputar-putar mencari slot kosong tanpa kepastian informasi, sehingga memicu keterlambatan masuk kelas.

**Akar Masalah:** Tidak tersedianya informasi ketersediaan slot parkir secara jelas dan *real-time*.

### Rumusan Masalah
1. Bagaimana cara membantu mahasiswa menemukan tempat parkir yang tersedia secara cepat dan efisien agar tidak terlambat kuliah?
2. Apa saja kendala mahasiswa saat mencari tempat parkir sehingga menyebabkan keterlambatan?
3. Mengapa mahasiswa membutuhkan informasi ketersediaan parkir sebelum tiba di kampus?
4. Bagaimana keterkaitan masalah parkir dengan Pancasila, UUD 1945, dan kewarganegaraan?

---

## 2. Analisis *Design Thinking*

Pendekatan yang digunakan dalam laporan ini mencakup tahapan **Empathize**, **Define**, **Ideate**, dan **Prototype**:

1. **Empathize (Memahami Pengguna)**
   - Mahasiswa berputar-putar karena tidak mengetahui lokasi parkir yang kosong.
   - Area parkir penuh pada jam sibuk (pagi atau menjelang jam masuk kuliah).
   - Mahasiswa merasa terburu-buru dan khawatir terlambat.
   - Belum tersedia informasi yang jelas mengenai ketersediaan slot parkir.

2. **Define (Menentukan Masalah)**
   - Mahasiswa kesulitan menemukan parkir kosong karena ketiadaan informasi ketersediaan tempat parkir yang akurat sebelum maupun saat berada di area kampus.

3. **Ideate (Ide Solusi)**

| Rumusan Masalah | Ide Solusi |
| :---: | :--- |
| **1** | Aplikasi informasi parkir; peta digital menuju area parkir; jumlah slot kosong *real-time*. |
| **2** | Informasi area yang sering penuh di jam sibuk; rekomendasi area alternatif; saran datang lebih awal. |
| **3** | Sistem informasi yang menampilkan slot dan lokasi kosong sebelum mahasiswa berangkat agar tidak perlu berkeliling. |

> **Konsep Utama:** Aplikasi informasi parkir kampus yang menampilkan jumlah & lokasi slot secara *real-time*, peta digital, kepadatan jam sibuk, serta rekomendasi area alternatif dengan data yang bersumber dari sensor di tiap slot parkir.

---

## 3. Prototype Perangkat Keras (Arduino & HC-SR04)

Sebagai pembuktian konsep (*proof of concept*) untuk sisi pengumpulan data slot, dibuat prototype **1 unit pendeteksi untuk 1 slot parkir** berbasis mikrokontroler Arduino Uno R3.

### Komponen yang Dibutuhkan

| No | Komponen | Jumlah | Fungsi pada Sistem Parkir |
| :-: | :--- | :-: | :--- |
| 1 | Arduino Uno R3 (`U1`) | 1 | Otak sistem yang memproses data sensor dan mengendalikan LED serta buzzer. |
| 2 | Sensor Ultrasonik HC-SR04 (`DIST1`) | 1 | Mendeteksi ada atau tidaknya kendaraan di slot parkir melalui pengukuran jarak. |
| 3 | LED Hijau | 1 | Indikator visual slot parkir **kosong**. |
| 4 | LED Merah | 1 | Indikator visual slot parkir **terisi**. |
| 5 | Resistor 1 kΩ (`R1`, `R2`) | 2 | Membatasi arus listrik agar LED tidak rusak. |
| 6 | Buzzer Piezo (`PIEZO1`) | 1 | Memberi peringatan suara saat slot terisi. |
| 7 | Breadboard Kecil | 1 | Media merangkai komponen tanpa solder. |

### Konfigurasi Pin (*Pinout*)

| Komponen / Pin Modul | Pin Arduino Uno | Keterangan |
| :--- | :---: | :--- |
| HC-SR04 `ECHO` | `D2` | Input pembacaan durasi pantulan gelombang |
| HC-SR04 `TRIG` | `D3` | Output pemicu sinyal ultrasonik (10 µs) |
| LED Hijau (`led1`) | `D4` | Indikator slot kosong (melalui resistor 1 kΩ) |
| LED Merah (`led2`) | `D5` | Indikator slot terisi (melalui resistor 1 kΩ) |
| Buzzer Piezo (`buzzerPin`) | `D6` | Nada peringatan 2000 Hz saat slot terisi |
| HC-SR04 `VCC` & Katoda/GND | `5V` & `GND` | Catu daya dan ground melalui rel breadboard |

### Logika Kerja Deteksi

- **Batas Jarak (*Threshold*):** `30 cm`
- **Jarak `< 30 cm` (Slot Terisi):** LED merah menyala dan buzzer berbunyi pada frekuensi `2000 Hz` selama `400 ms`, lalu berhenti `300 ms`.
- **Jarak `>= 30 cm` (Slot Kosong):** LED hijau menyala/berkedip dengan durasi `400 ms`.
- **Monitoring:** Data jarak dalam satuan `cm` dikirimkan melalui Serial Monitor (`9600 bps`).

### Kode Program Arduino

```cpp
const int led1 = 4; // green LED
const int led2 = 5; // REd LED
const int echoPin = 2;
const int trigPin = 3;
const int buzzerPin = 6; // Buzzer pin
const int nThreshold = 30; // 30 cm threshold
long nDuration;
int nDistance;

void setup()
{
  pinMode(led1, OUTPUT);
  pinMode(led2, OUTPUT);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("Starting ultrasonic detector...");
}

void loop() {
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  nDuration = pulseIn(echoPin, HIGH);
  nDistance = nDuration * (0.034 / 2); // kecepatan suara ~340 m/s (0.034 cm/us)
  Serial.print(nDistance);
  Serial.println(" cm");
  if (nDistance < nThreshold) {
    tone(buzzerPin, 2000);
    digitalWrite(led2, HIGH);
    delay(400);
    noTone(buzzerPin);
    delay(300);
    digitalWrite(led2, LOW);
  }
  else {
    digitalWrite(led1, HIGH);
    delay(400);
    digitalWrite(led1, LOW);
  }
}
```

---

## 4. Keterkaitan dengan Pancasila, UUD 1945, dan Kewarganegaraan

Masalah parkir kampus dipandang sebagai persoalan fasilitas bersama yang menyangkut hak, kewajiban, dan ketertiban warga kampus:

### Nilai Pancasila
- **Sila ke-2 (Kemanusiaan yang Adil dan Beradab):** Kampus memperhatikan kebutuhan mahasiswa melalui fasilitas parkir yang nyaman dan informasi yang jelas.
- **Sila ke-3 (Persatuan Indonesia):** Saling menghargai dan menjaga ketertiban tanpa berebut tempat.
- **Sila ke-4 (Kerakyatan / Musyawarah):** Saran dan keluhan disampaikan secara santun kepada pihak kampus untuk dimusyawarahkan.
- **Sila ke-5 (Keadilan Sosial):** Parkir adalah fasilitas bersama yang digunakan secara tertib dan adil agar semua mendapat kesempatan.

### Landasan UUD 1945
- **Pasal 28C ayat (1) & Pasal 31 ayat (1):** Hak atas pendidikan — keterlambatan akibat kesulitan parkir berpotensi mengganggu proses belajar.
- **Pasal 28F:** Hak memperoleh informasi — sejalan dengan kebutuhan informasi ketersediaan parkir.
- **Pasal 28E ayat (3):** Hak mengeluarkan pendapat — menyampaikan masukan/saran perbaikan ke pihak kampus.
- **Pasal 27 ayat (1):** Kedudukan yang sama dan kewajiban menaati aturan parkir.
- **Pasal 28J ayat (1):** Kewajiban menghormati hak orang lain dengan tidak menyerobot atau parkir sembarangan.

### Aspek Kewarganegaraan
- **Hak:** Menggunakan fasilitas parkir kampus sesuai aturan.
- **Kewajiban:** Menaati aturan dan menjaga ketertiban area parkir.
- **Partisipasi:** Menyampaikan saran atau keluhan konstruktif untuk peningkatan fasilitas bersama.

---

## 5. Hasil Analisis & Rekomendasi Pengembangan

Berdasarkan peninjauan laporan dan implementasi prototype, berikut poin analisis dan arah pengembangan selanjutnya:

### Temuan & Catatan Teknis
1. **Cakupan Prototype Saat Ini:** Prototype baru mencakup simulasi **1 slot parkir** di level sensor lokal (LED + buzzer + Serial Monitor). Integrasi jaringan, basis data, peta digital, dan aplikasi pengguna belum diimplementasikan.
2. **Penanganan Nilai `0 cm` pada `pulseIn()`:** Jika pantulan ultrasonik gagal terbaca (*timeout*), `pulseIn()` mengembalikan nilai `0`, sehingga kondisi `nDistance < 30` akan menganggap slot **terisi** (*false positive*). Perlu validasi `nDistance > 0 && nDistance < nThreshold` serta pulsa awal `LOW` (`2 µs`) sebelum `HIGH` pada `trigPin`.
3. **Catatan Rumus Kecepatan Suara:** Perhitungan `nDuration * (0.034 / 2)` sudah tepat untuk mengonversi mikrodetik ke sentimeter (kecepatan suara di udara ≈ `340 m/s` atau `0,034 cm/µs`), meskipun komentar kode asli tertulis `3.4 m/s`.
4. **Kalibrasi Lingkungan Nyata:** Ambang batas `30 cm` cocok untuk simulasi meja/Tinkercad. Pada area parkir nyata, sensor perlu dikalibrasi ulang sesuai jarak pemasangan, jenis kendaraan (motor/mobil), dan penambahan filter pembacaan agar tidak terpicu oleh pejalan kaki.

### Roadmap Pengembangan Berikutnya
- [ ] **Konektivitas IoT:** Mengganti atau menghubungkan Arduino Uno dengan mikrokontroler berkemampuan Wi-Fi (misalnya ESP8266/ESP32) untuk mengirim status slot ke server.
- [ ] **Skalabilitas Multi-Slot:** Mendukung pemantauan banyak slot parkir sekaligus beserta agregasi kapasitas per zona/area.
- [ ] **Backend & Database *Real-Time*:** Menyimpan status slot terkini dan histori kepadatan jam sibuk.
- [x] **Aplikasi Informasi Parkir (Prototype Web):** Menampilkan jumlah & peta lokasi slot kosong *real-time* (termasuk Area Parkir Belakang), peringatan jam padat, rekomendasi area alternatif, serta simulator sensor HC-SR04.
- [ ] **Tahap Pengujian (*Test*):** Melengkapi siklus *Design Thinking* dengan uji coba pengguna (*usability testing*) dan uji lapangan.

---

## 6. Aplikasi Web React (`SMART PARKIR UNPAM`)

Implementasi antarmuka web lengkap berbasis **React.js + Vite + Lucide React** sesuai desain UI **SMART PARKIR UNPAM** (menggunakan data dummy/simulasi frontend).

### Halaman yang Tersedia
1. `Login` (Admin, Mahasiswa, Petugas + portal demo cepat)
2. `Dashboard Admin` (5 KPI, grafik okupansi harian, grafik masuk/keluar, denah Zona A, aktivitas terbaru)
3. `Monitoring Parkir` (slot Motor `M-01..M-12` & Mobil `C-01..C-12`, pencarian & filter, ubah status simulasi)
4. `Data Kendaraan` (pencarian, filter peran, tambah/edit/hapus kendaraan, modal QR Code)
5. `Riwayat Parkir` (filter tanggal/area/nopol, ekspor CSV & cetak PDF)
6. `Data Pengguna` (tab peran pengguna & pengaturan hak akses interaktif)
7. `Laporan` (rekapitulasi utilisasi zona, grafik analitik, ekspor laporan)
8. `Dashboard Mahasiswa` (ketersediaan slot kampus & Area Motor Belakang, QR Code identitas, registrasi kendaraan, riwayat pribadi)
9. `Dashboard Petugas Parkir` (pemindai QR Code gerbang, verifikasi masuk/keluar, daftar kendaraan aktif)
10. `Pengaturan` (kapasitas kampus, jam puncak, ambang sensor HC-SR04, preferensi sistem)

### Cara Menjalankan di Terminal VS Code
```bash
npm install
npm run dev
```
Lalu buka URL lokal Vite yang tampil di terminal (umumnya `http://localhost:5173`).
