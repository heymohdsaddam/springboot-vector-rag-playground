import { useCallback, useEffect, useRef, useState } from "react";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import MovieCatalog from "./components/MovieCatalog.jsx";
import MovieModal from "./components/MovieModal.jsx";
import MovieResults from "./components/MovieResults.jsx";

import { getAllMovies, searchMovies } from "./services/movieApi.js";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchSection = useRef(null);
  const searchController = useRef(null);

  const closeMovie = useCallback(() => setSelectedMovie(null), []);

  // Fetch all movies from Spring Boot
  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      try {
        const data = await getAllMovies(controller.signal);

        if (!controller.signal.aborted) {
          setMovies(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    return () => searchController.current?.abort();
  }, []);

  useEffect(() => {
    if (search?.loading) {
      searchSection.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [search]);

  async function handleSearch(query) {
    searchController.current?.abort();

    const controller = new AbortController();

    searchController.current = controller;

    setSearch({
      query,
      matches: [],
      loading: true,
      error: "",
    });

    try {
      const matches = await searchMovies(query, controller.signal);

      if (!controller.signal.aborted) {
        setSearch({
          query,
          matches,
          loading: false,
          error: "",
        });
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setSearch({
          query,
          matches: [],
          loading: false,
          error: error.message,
        });
      }
    }
  }

  return (
    <>
      <Header />

      <Hero onSearch={handleSearch} />

      <main>
        {search && (
          <section className="section" id="searchSection" ref={searchSection}>
            <div className="section-header">
              <div>
                <h2 className="section-title">Semantic Search Results</h2>

                <p className="section-subtitle">
                  Searching by meaning for: "{search.query}"
                </p>
              </div>
            </div>

            <MovieResults
              {...search}
              movies={movies}
              onSelect={setSelectedMovie}
              loadingText="Creating query embedding..."
              errorText="Could not call the movie API."
            />
          </section>
        )}

        <MovieCatalog
          movies={movies}
          loading={loading}
          error={error}
          onSelect={setSelectedMovie}
        />
      </main>

      {selectedMovie && (
        <MovieModal
          key={selectedMovie.id}
          movie={selectedMovie}
          movies={movies}
          onClose={closeMovie}
          onSelect={setSelectedMovie}
        />
      )}

      <footer>
        MovieMatch | React, Spring Boot, PostgreSQL and Gemini Embeddings.
      </footer>
    </>
  );
}
