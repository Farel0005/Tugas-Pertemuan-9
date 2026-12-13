import { useState } from "react";

const TABS = ["Beranda", "Cari", "Unggah", "Profil"];

// Komponen 3: BottomTabs - memiliki state tab aktif sendiri
export default function BottomTabs() {
  const [aktif, setAktif] = useState("Cari");
  return (
    <nav className="tabs" aria-label="Navigasi utama">
      {TABS.map((t) => (
        <button
          key={t}
          type="button"
          className={t === aktif ? "tab is-active" : "tab"}
          aria-current={t === aktif ? "page" : undefined}
          onClick={() => setAktif(t)}
        >
          {t}
        </button>
      ))}
    </nav>
  );
}
