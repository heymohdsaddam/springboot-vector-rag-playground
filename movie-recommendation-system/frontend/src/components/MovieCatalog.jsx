import { useState } from "react";
import MovieCard from "./MovieCard.jsx";

const FILTERS = ["All", "Hollywood", "Bollywood"];

export default function MovieCatalog({ movies, loading, error, onSelect }) {
  const [filter, setFilter] = useState("All");

  const filteredMovies =
    filter === "All"
      ? movies
      : movies.filter((movie) => movie.industry === filter);

  return (
    <section className="section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Explore the catalog</h2>

          <p className="section-subtitle">
            {movies.length} movies available. Click any movie to find similar
            movies.
          </p>
        </div>

        <div className="filters">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              className={`filter-button ${filter === item ? "active" : ""}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading">
          <span className="spinner" />
          Loading movies...
        </div>
      ) : error ? (
        <div className="error-state">{error}</div>
      ) : filteredMovies.length === 0 ? (
        <div className="empty-state">No movies found.</div>
      ) : (
        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
          ))}
        </div>
      )}
    </section>
  );
}
