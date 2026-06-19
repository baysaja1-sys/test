# 📊 Dashboard Fulfillment Endstate

Dashboard monitoring fulfillment endstate untuk area **Southern Jakarta**.

![Dashboard Preview](https://via.placeholder.com/800x400/1a237e/ffffff?text=Dashboard+Fulfillment+Endstate)

## ✨ Fitur

| Fitur | Deskripsi |
|-------|-----------|
| 📁 **Upload File** | Upload file `.xls`, `.xlsx`, atau `.csv` langsung di browser |
| 📊 **Summary Table** | Tabel per STO (Service Area) dengan semua metrik |
| 🔍 **Search & Filter** | Cari STO, HSA, OSA secara realtime |
| 📈 **Charts** | Pie chart distribusi PI, bar chart inprogress & PS/RE |
| 📋 **Detail View** | Klik baris tabel untuk lihat detail per AMCREW/teknisi |
| 📤 **Export Excel** | Download hasil summary ke file Excel |
| 🖨️ **Print Friendly** | Optimized untuk print |
| 🎨 **Color Coding** | Merah/kuning/hijau sesuai performa |

## 📁 Struktur Folder

```
dashboard_package/
├── index.html          # Halaman utama
├── css/
│   └── style.css       # Styling
├── js/
│   └── app.js          # Logic & data processing
├── data/
│   └── data.json       # Data summary (auto-generated)
└── README.md           # Dokumentasi ini
```

## 🚀 Cara Deploy ke GitHub Pages

### 1. Buat Repository Baru
```bash
# Buat repo kosong di GitHub (misal: dashboard-fulfillment)
```

### 2. Upload File
```bash
# Clone repo
git clone https://github.com/USERNAME/dashboard-fulfillment.git
cd dashboard-fulfillment

# Copy semua file dari folder dashboard_package
cp -r /path/to/dashboard_package/* .

# Commit & push
git add .
git commit -m "Initial dashboard deployment"
git push origin main
```

### 3. Aktifkan GitHub Pages
1. Buka repository di GitHub
2. Klik **Settings** → **Pages**
3. Di bagian **Source**, pilih **Deploy from a branch**
4. Pilih branch **main** dan folder **/(root)**
5. Klik **Save**
6. Tunggu 1-2 menit, lalu akses: `https://USERNAME.github.io/dashboard-fulfillment`

## 📤 Cara Upload Data Baru

1. Buka dashboard di browser
2. Klik area **Upload File Data**
3. Pilih file `.xls`, `.xlsx`, atau `.csv`
4. Dashboard akan otomatis memproses dan menampilkan data baru

> ⚠️ **Note**: File diproses sepenuhnya di browser (client-side). Tidak ada data yang diupload ke server.

## 🖥️ Cara Run Lokal

### Opsi 1: Buka File Langsung
```bash
# Buka index.html di browser
double-click index.html
```

### Opsi 2: Pakai Live Server (VS Code)
1. Install extension **Live Server** di VS Code
2. Klik kanan `index.html` → **Open with Live Server**

### Opsi 3: Pakai Python HTTP Server
```bash
cd dashboard_package
python -m http.server 8000
# Buka http://localhost:8000
```

### Opsi 4: Pakai Node.js (npx)
```bash
cd dashboard_package
npx serve .
# Buka http://localhost:3000
```

## 📊 Struktur Data

### ORDER PI
| Kolom | Keterangan |
|-------|-----------|
| Manja Exp | Order dengan tanggal manja sudah lewat (overdue) |
| Manja | Order dengan tanggal manja normal |
| Manja H+ | Order dengan Auto PI |
| Non Manja | Order tanpa tanggal manja |

### INPROGRESS ORDER
| Kolom | Keterangan |
|-------|-----------|
| Contwork | Continue Work |
| Canclwork | Cancel Work |
| Workfail | Work Failed |
| Startwork | Start Work |
| Complete | Completed |

### PS TO RE
| Kolom | Keterangan |
|-------|-----------|
| PS HI | Pre-Survey Hari Ini |
| RE HI | Realisasi Hari Ini |
| PS/RE% | Persentase PS terhadap RE |
| Outlook | Proyeksi order |
| MTD | Month-to-Date |

### PRODUKTIVITAS TEKNISI
| Kolom | Keterangan |
|-------|-----------|
| JML Teknisi | Jumlah teknisi aktif |
| Teknis/RE | Rasio teknisi per RE |
| Teknis/PS | Rasio teknisi per PS |

## 🎨 Color Coding

| Warna | Arti |
|-------|------|
| 🟢 Hijau | Good / Target tercapai |
| 🟡 Kuning | Warning / Perlu perhatian |
| 🔴 Merah | Danger / Di bawah target |

## ⌨️ Keyboard Shortcuts

| Shortcut | Aksi |
|----------|------|
| `Ctrl + E` | Export ke Excel |
| `Esc` | Tutup modal |

## 🛠️ Teknologi

- **HTML5** - Struktur halaman
- **CSS3** - Styling & animasi
- **Vanilla JavaScript** - Logic (no framework)
- **Chart.js** - Visualisasi chart
- **SheetJS (XLSX)** - Parse & export Excel
- **GitHub Pages** - Hosting

## 📝 Changelog

### v1.0.0 (19 Juni 2026)
- ✅ Dashboard utama dengan tabel summary
- ✅ 3 chart visualisasi (Pie, Bar, Bar)
- ✅ Upload file XLS/XLSX/CSV
- ✅ Export ke Excel
- ✅ Detail modal per STO
- ✅ Search & filter
- ✅ Color coding performa
- ✅ Responsive design
- ✅ Print-friendly

## 👤 Author

Dibuat untuk monitoring fulfillment endstate Southern Jakarta.

---

<p align="center">
  Made with ❤️ for better data visualization
</p>
