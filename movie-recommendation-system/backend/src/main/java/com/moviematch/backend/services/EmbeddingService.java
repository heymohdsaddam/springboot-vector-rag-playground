package com.moviematch.backend.services;

import com.moviematch.backend.model.Movie;
import com.moviematch.backend.repositories.MovieRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.document.Document;
import org.springframework.ai.embedding.EmbeddingModel;
import org.springframework.ai.vectorstore.EmbeddedDocument;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmbeddingService {

  private final EmbeddingModel embeddingModel;
  private final VectorStore vectorStore;
  private final MovieRepository movieRepository;
  private final JdbcTemplate jdbcTemplate;

  // Generate an embedding from text
  public float[] generateEmbedding(String text) {
    return embeddingModel.embed(text);
  }

  // Prepare movie content for embedding
  public String prepareMovieContent(Movie movie) {
    return "Title: " + movie.getTitle()
        + "\nDescription: " + movie.getDescription();
  }

  // Generate a permanent UUID for each movie
  public UUID getVectorId(Long movieId) {
    return UUID.nameUUIDFromBytes(
        ("movie:" + movieId)
            .getBytes(StandardCharsets.UTF_8)
    );
  }

  // Check whether an unchanged embedding exists
  public boolean embeddingExists(UUID id, String content) {

    String sql = """
                SELECT EXISTS (
                    SELECT 1 FROM public.vector_store
                    WHERE id = ?
                    AND content = ?
                    AND embedding IS NOT NULL
                )
                """;

    return Boolean.TRUE.equals(
        jdbcTemplate.queryForObject(
            sql, Boolean.class, id, content
        )
    );
  }

  // Generate and store a single movie embedding
  public boolean embedMovie(Movie movie) {

    UUID vectorId = getVectorId(movie.getId());
    String content = prepareMovieContent(movie);

    if (embeddingExists(vectorId, content)) {
      log.info("Skipping existing embedding: {}",
          movie.getTitle());

      return false;
    }

    Document document = Document.builder()
        .id(vectorId.toString())
        .text(content)
        .metadata("movieId", movie.getId())
        .metadata("title", movie.getTitle())
        .build();

    float[] embedding = generateEmbedding(content);

    vectorStore.upsert(
        List.of(new EmbeddedDocument(document, embedding))
    );

    log.info("Embedding stored: {}", movie.getTitle());

    return true;
  }

  // Generate embeddings for all movies
  public void embedAllMovies() {

    List<Movie> movies = movieRepository.findAll();

    int generated = 0;
    int skipped = 0;

    log.info("Found {} movies in database", movies.size());

    for (Movie movie : movies) {

      if (embedMovie(movie)) {
        generated++;
      } else {
        skipped++;
      }
    }

    log.info("Movie embedding process completed");
    log.info("Generated: {}", generated);
    log.info("Skipped: {}", skipped);
  }
}