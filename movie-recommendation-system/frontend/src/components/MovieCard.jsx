import Poster from './Poster.jsx';

export default function MovieCard({ movie, similarity, onSelect }) {
  return (
    <article className="movie-card" role="button" tabIndex={0}
      aria-label={`Find movies similar to ${movie.title}`}
      onClick={() => onSelect(movie)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(movie);
        }
      }}>
      <div className="poster-wrap">
        <Poster movie={movie} className="poster" lazy />
        <div className="poster-overlay"><span>▶ Find similar movies</span></div>
      </div>
      <div className="card-body">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta"><span>{movie.year}</span><span>{movie.industry}</span></div>
        {similarity != null && (
          <div className="score">Cosine similarity: {Number(similarity).toFixed(3)}</div>
        )}
      </div>
    </article>
  );
}
