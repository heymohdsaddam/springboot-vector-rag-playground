package com.moviematch.backend.model;

import jakarta.persistence.*;
    import lombok.*;

@Entity
@Table(name = "movies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Movie {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String title;

  @Column(length = 2000)
  private String description;

  @Column(name = "release_year")
  private int year;

  private String industry;

  @Column(length = 500)
  private String poster;
}