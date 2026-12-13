// Komponen 1: MateriCard - menerima props, tanpa state
export default function MateriCard({ judul, meta, jenis, rating, terverifikasi }) {
  return (
    <article className="card">
      <div className="card__thumb" aria-hidden="true">{jenis}</div>
      <div className="card__body">
        <h3 className="card__title">{judul}</h3>
        <p className="card__meta">{meta}</p>
        <p className="card__rating">★ {rating.toFixed(1)}</p>
        {terverifikasi && <span className="badge">✓ Terverifikasi</span>}
      </div>
    </article>
  );
}
