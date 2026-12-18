import { useEffect, useRef, useState } from "react";
import { getSimilarMovies } from "../services/movieApi.js";
import MovieResults from "./MovieResults.jsx";
import Poster from "./Poster.jsx";

export default function MovieModal({ movie, movies, onClose, onSelect }) {
  const [result, setResult] = useState({
    matches: [],
    loading: true,
    error: "",
  });
  const closeRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    setResult({
      matches: [],
      loading: true,
      error: "",
    });

    getSimilarMovies(movie.id, controller.signal)
      .then((matches) => {
        if (!controller.signal.aborted) {
          setResult({
            matches,
            loading: false,
            error: "",
          });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({
            matches: [],
            loading: false,
            error: error.message,
          });
        }
      });

    return () => controller.abort();
  }, [movie.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
      >
        <div className="modal-hero">
          <button
            ref={closeRef}
            className="close-button"
            type="button"
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
          <Poster movie={movie} className="modal-poster" />
          <div className="modal-copy">
            <h2 id="modalTitle">{movie.title}</h2>
            <p>{movie.description}</p>
            <span className="pill">{movie.industry}</span>
            <span className="pill">{movie.year}</span>
          </div>
        </div>
        <div className="similar-section">
          <h3>Because you picked {movie.title}</h3>
          <p className="similar-note">
            Ranked using cosine similarity between the selected movie's stored
            embedding and every other movie embedding.
          </p>
          <MovieResults
            {...result}
            movies={movies}
            onSelect={onSelect}
            loadingText="Comparing this movie with stored vectors..."
            errorText="Could not load similar movies."
          />
        </div>
      </div>
    </div>
  );
}
