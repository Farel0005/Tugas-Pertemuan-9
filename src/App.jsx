import { useState } from "react";
import { MATERI, JENIS } from "./data/materi.js";
import MateriList from "./components/MateriList.jsx";
import BottomTabs from "./components/BottomTabs.jsx";

// Halaman Hasil Cari (Gambar 4.3 wireframe Tugas 1)
export default function App() {
  const [kata, setKata] = useState("");
  const [jenis, setJenis] = useState("Semua");
  const [hanyaVerif, setHanyaVerif] = useState(false);

  const hasil = MATERI.filter(
    (m) =>
      m.judul.toLowerCase().includes(kata.trim().toLowerCase()) &&
      (jenis === "Semua" || m.jenis === jenis) &&
      (!hanyaVerif || m.terverifikasi)
  );

  return (
    <div className="screen">
      <header className="topbar">Cari materi</header>
      <main className="content">
        <input
          type="search"
          className="input"
          placeholder="Cari mata kuliah, dosen, atau materi"
          aria-label="Cari materi"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
        />
        <div className="chips" role="group" aria-label="Filter jenis">
          {JENIS.map((j) => (
            <button
              key={j}
              type="button"
              className={j === jenis ? "chip is-active" : "chip"}
              onClick={() => setJenis(j)}
            >
              {j}
            </button>
          ))}
          <button
            type="button"
            className={hanyaVerif ? "chip is-active" : "chip"}
            aria-pressed={hanyaVerif}
            onClick={() => setHanyaVerif(!hanyaVerif)}
          >
            ✓ Terverifikasi
          </button>
        </div>
        <p className="count" aria-live="polite">{hasil.length} materi ditemukan</p>
        <MateriList items={hasil} />
      </main>
      <BottomTabs />
    </div>
  );
}
