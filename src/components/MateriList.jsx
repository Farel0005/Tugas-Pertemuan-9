import MateriCard from "./MateriCard.jsx";

// Komponen 2: MateriList - merender daftar dengan key
export default function MateriList({ items }) {
  if (items.length === 0) {
    return <p className="empty">Tidak ada materi yang cocok.</p>;
  }
  return (
    <div className="list">
      {items.map((m) => (
        <MateriCard
          key={m.id}
          judul={m.judul}
          meta={m.meta}
          jenis={m.jenis}
          rating={m.rating}
          terverifikasi={m.terverifikasi}
        />
      ))}
    </div>
  );
}
