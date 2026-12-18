import MovieCard from "./MovieCard.jsx";

export default function MovieResults({
  movies = [],
  matches,
  loading,
  error,
  loadingText,
  errorText,
  onSelect,
}) {
  if (loading) {
    return (
      <div className="loading" role="status">
        <span className="spinner" />
        {loadingText}
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state" role="alert">
        {errorText}
        <br />
        <br />
        {error}
      </div>
    );
  }

  const movieByTitle = new Map(
    movies.map((movie) => [movie.title.toLowerCase(), movie]),
  );

  const results = matches.flatMap((match) => {
    const movie =
      typeof match?.title === "string"
        ? movieByTitle.get(match.title.toLowerCase())
        : null;

    return movie ? [{ movie, similarity: match.match }] : [];
  });

  if (!results.length) {
    return <div className="empty-state">No matching movies found.</div>;
  }

  return (
    <div className="result-grid">
      {results.map(({ movie, similarity }) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          similarity={similarity}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
