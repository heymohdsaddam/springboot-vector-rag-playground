
package com.moviematch.backend.config;

import com.moviematch.backend.services.EmbeddingService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class MovieEmbeddingInitializer
    implements ApplicationRunner {

  private final EmbeddingService embeddingService;

  @Override
  public void run(ApplicationArguments args) {

    log.info("Starting movie embedding initialization...");

    embeddingService.embedAllMovies();

    log.info("Movie embedding initialization completed.");
  }
}