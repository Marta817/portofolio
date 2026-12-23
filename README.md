# Website Portofolio — Marta Safitri

Website portofolio berbasis **React + Vite** untuk **Marta Safitri** (Mahasiswi S1 Software Engineering, Telkom University Purwokerto). Seluruh data CV disimpan rapi dalam satu file JSON lokal sehingga cepat, ringan, dan mudah di-deploy gratis ke **Vercel**, **Netlify**, atau **GitHub Pages** tanpa memerlukan server backend.

## Struktur Folder

```text
potofolio_marta/
├── package.json                       # Shortcut script: npm run dev / npm run build
├── README.md
└── frontend/                          # Aplikasi React + Vite
    ├── public/
    │   └── images/
    │       ├── marta-cutout.png       # Foto cutout transparan (Hero & Tentang Saya)
    │       └── marta-portrait.jpg     # Foto crop potret
    ├── src/
    │   ├── data/
    │   │   ├── portfolio.json         # Seluruh data CV (edit file ini untuk update isi web!)
    │   │   └── portfolioData.js       # Loader data + penghitung statistik otomatis
    │   ├── components/                # Navbar, Hero, AboutEducation, ProjectsSection, ExperienceSection, SkillsCertificates, ContactSection, Footer
    │   ├── styles/                    # tokens.css (Dark Crimson / Light Editorial theme) & global.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── vite.config.js
    └── package.json
```

## Cara Menjalankan

### 1. Install Dependencies (cukup sekali)
```powershell
npm --prefix frontend install
```

### 2. Jalankan Website (1 Terminal saja)
Dari folder root `d:\potofolio_marta`:
```powershell
npm run dev
```
Lalu buka `http://localhost:5173` di browser.

### 3. Build untuk Deploy (Vercel / Netlify / GitHub Pages)
```powershell
npm run build
```
Hasil siap deploy berada di folder `frontend/dist/`.

## Cara Mengubah Data CV

Cukup edit file `frontend/src/data/portfolio.json` (profil, nomor WA, LinkedIn, pengalaman magang, proyek, organisasi, sertifikat, atau keahlian) — perubahan akan langsung tampil otomatis di browser saat mode `dev` berjalan!
