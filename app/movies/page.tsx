import Link from 'next/link';

type Show = {
  id: number;
  name: string;
  image: { medium: string } | null;
  rating: { average: number | null };
  genres: string[];
};

export default async function MoviesList() {
  const res = await fetch('https://api.tvmaze.com/shows', {
    cache: 'no-store', // 👈 important for Vercel stability
  });

  if (!res.ok) {
    throw new Error('Failed to fetch shows');
  }

  const shows: Show[] = await res.json();

  const topShows = shows.slice(0, 20);

  return (
    <div>
      <h1 className="page-title">Popular Shows</h1>

      <div className="movies-grid">
        {topShows.map((show) => (
          <Link
            href={`/movies/${show.id}`}
            key={show.id}
            className="movie-card"
          >
            {show.image ? (
              <img
                src={show.image.medium}
                alt={show.name}
                className="movie-poster"
              />
            ) : (
              <div className="no-image">No Image</div>
            )}

            <div className="movie-info">
              <h2 className="movie-title">{show.name}</h2>

              <p className="movie-genre">
                {show.genres?.length ? show.genres.join(', ') : 'N/A'}
              </p>

              <p className="movie-rating">
                ⭐ {show.rating?.average ?? 'No rating'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}