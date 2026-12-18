package com.moviematch.backend.controllers;


import com.moviematch.backend.model.Movie;
import com.moviematch.backend.services.MovieService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/movies")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class MovieController {

  private final MovieService movieService;

  // Add a single movie
  @PostMapping
  public ResponseEntity<Movie> addMovie(@RequestBody Movie movie) {
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(movieService.addMovie(movie));
  }

  // Add multiple movies
  @PostMapping("/bulk")
  public ResponseEntity<List<Movie>> addMovies(
      @RequestBody List<Movie> movies) {
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(movieService.addMovies(movies));
  }

  // Get all movies
  @GetMapping
  public ResponseEntity<List<Movie>> getAllMovies() {
    return ResponseEntity.ok(movieService.getAllMovies());
  }

  // Get movie by ID
  @GetMapping("/{id}")
  public ResponseEntity<Movie> getMovieById(@PathVariable Long id) {
    return ResponseEntity.ok(movieService.getMovieById(id));
  }

  // Get movie by title
  @GetMapping("/title/{title}")
  public ResponseEntity<Movie> getMovieByTitle(
      @PathVariable String title) {
    return ResponseEntity.ok(movieService.getMovieByTitle(title));
  }

  // Get movies by industry
  @GetMapping("/industry/{industry}")
  public ResponseEntity<List<Movie>> getMoviesByIndustry(
      @PathVariable String industry) {
    return ResponseEntity.ok(
        movieService.getMoviesByIndustry(industry));
  }

  // Update movie
  @PutMapping("/{id}")
  public ResponseEntity<Movie> updateMovie(
      @PathVariable Long id,
      @RequestBody Movie movie) {
    return ResponseEntity.ok(
        movieService.updateMovie(id, movie));
  }

  // Delete movie
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteMovie(@PathVariable Long id) {
    movieService.deleteMovie(id);
    return ResponseEntity.noContent().build();
  }

  // semantic search
  @GetMapping("/search")
  public ResponseEntity<List<Movie>> searchMovies(@RequestParam String query) {
    return ResponseEntity.ok(movieService.searchMovies(query));
  }

  @GetMapping("/{id}/similar")
  public ResponseEntity<List<Movie>> getSimilarMovies(
      @PathVariable Long id) {

    return ResponseEntity.ok(movieService.getSimilarMovies(id)
    );
  }
}

