import Link from 'next/link';
import { notFound } from 'next/navigation';

type ShowDetail = {
  id: number;
  name: string;
  image: { original: string } | null;
  rating: { average: number | null };
  genres: string[];
  summary: string | null;
  language: string;
  status: string;
  premiered: string | null;
};

export default async function MovieDetails({
  params,
}: {
  params: { id: string };
}) {
  const res = await fetch(`https://api.tvmaze.com/shows/${params.id}`, {
    cache: 'no-store', // 👈 important for Vercel reliability
  });

  if (!res.ok) {
    notFound(); // 👈 cleaner Next.js way
  }

  const show: ShowDetail = await res.json();

  const cleanSummary = show.summary
    ? show.summary.replace(/<[^>]*>/g, '')
    : 'No summary available.';

  return (
    <div className="detail-container">
      <Link href="/movies" className="back-link">
        ← Back to Movies
      </Link>

      <div className="detail-card">
        {show.image && (
          <img
            src={show.image.original}
            alt={show.name}
            className="detail-poster"
          />
        )}

        <div className="detail-info">
          <h1 className="detail-title">{show.name}</h1>

          <div className="detail-meta">
            <span>⭐ {show.rating.average ?? 'N/A'}</span>
            <span>🌍 {show.language}</span>
            <span>📺 {show.status}</span>
            {show.premiered && <span>📅 {show.premiered}</span>}
          </div>

          <div className="detail-genres">
            {show.genres.map((genre) => (
              <span key={genre} className="genre-tag">
                {genre}
              </span>
            ))}
          </div>

          <p className="detail-summary">{cleanSummary}</p>
        </div>
      </div>
    </div>
  );
}