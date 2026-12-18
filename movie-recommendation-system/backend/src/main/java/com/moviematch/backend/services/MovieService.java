package com.moviematch.backend.services;


import com.moviematch.backend.model.Movie;
import com.moviematch.backend.repositories.MovieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MovieService {

  private final MovieRepository movieRepository;
  private final VectorStore vectorStore;


  // Add a single movie
  public Movie addMovie(Movie movie) {
    return movieRepository.save(movie);
  }

  // Add multiple movies
  public List<Movie> addMovies(List<Movie> movies) {
    return movieRepository.saveAll(movies);
  }

  // Get all movies
  public List<Movie> getAllMovies() {
    return movieRepository.findAll();
  }

  // Get movie by ID
  public Movie getMovieById(Long id) {
    return movieRepository.findById(id)
        .orElseThrow(() ->
            new RuntimeException("Movie not found with id: " + id));
  }

  // Get movie by title
  public Movie getMovieByTitle(String title) {
    return movieRepository.findByTitleIgnoreCase(title)
        .orElseThrow(() ->
            new RuntimeException("Movie not found: " + title));
  }

  // Get movies by industry
  public List<Movie> getMoviesByIndustry(String industry) {
    return movieRepository.findByIndustryIgnoreCase(industry);
  }

  // Update movie
  public Movie updateMovie(Long id, Movie movie) {
    Movie existingMovie = getMovieById(id);

    existingMovie.setTitle(movie.getTitle());
    existingMovie.setDescription(movie.getDescription());
    existingMovie.setYear(movie.getYear());
    existingMovie.setIndustry(movie.getIndustry());
    existingMovie.setPoster(movie.getPoster());

    return movieRepository.save(existingMovie);
  }

  // Delete movie
  public void deleteMovie(Long id) {
    Movie movie = getMovieById(id);
    movieRepository.delete(movie);
  }

  // semantic search
  public List<Movie> searchMovies(String query) {
    List<Document> documents = vectorStore.similaritySearch(
        SearchRequest.builder()
            .query(query)
            .topK(3)
            .similarityThreshold(0.5)
            .build()
    );
    return extractMovies(documents);
  }

  public List<Movie> getSimilarMovies(Long movieId) {
    Movie movie = movieRepository.findById(movieId)
        .orElse(new Movie());

    String query = "Title: " + movie.getTitle()
        + "\nDescription: " + movie.getDescription();
    List<Document> documents = vectorStore.similaritySearch(
        SearchRequest.builder()
            .query(query)
            .topK(3)
            .similarityThreshold(0.5)
            .filterExpression("movieId != " + movieId)
            .build()
    );

    return extractMovies(documents);
  }

  private List<Movie> extractMovies(List<Document> documents) {
    List<Movie> movies = new ArrayList<>();

    documents.forEach(document -> {
      Long id = Long.valueOf(
          document.getMetadata().get("movieId").toString()
      );

      Movie movie = movieRepository.findById(id)
          .orElse(new Movie());

      movies.add(movie);
    });

    return movies;
  }
}