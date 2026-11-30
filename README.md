# CatatanKu — Halaman Hasil Cari (Vite + React)

Implementasi halaman **Hasil Cari** dari wireframe Tugas 1 (Gambar 4.3) sebagai pohon komponen React.

## Pohon komponen

```
App                  state: kata, jenis, hanyaVerif
├── MateriList       props: items
│   └── MateriCard   props: judul, meta, jenis, rating, terverifikasi
└── BottomTabs       state: aktif
```

## Menjalankan

```bash
npm install
npm run dev
```
