const API_BASE = "/movies";

async function request(path = "", options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);

  if (!response.ok) {
    throw new Error(`Backend returned HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
    throw new Error(`Expected JSON but received ${contentType}`);
  }

  return response.json();
}

// Get all movies
export function getAllMovies(signal) {
  return request("", { signal });
}

// Get movie by ID
export function getMovieById(id) {
  return request(`/${id}`);
}

// Get movie by title
export function getMovieByTitle(title) {
  return request(`/title/${encodeURIComponent(title)}`);
}

// Get movies by industry
export function getMoviesByIndustry(industry) {
  return request(`/industry/${encodeURIComponent(industry)}`);
}

// Add a movie
export function addMovie(movie) {
  return request("", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });
}

// Add multiple movies
export function addMovies(movies) {
  return request("/bulk", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movies),
  });
}

// Update movie
export function updateMovie(id, movie) {
  return request(`/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });
}

// Delete movie
export function deleteMovie(id) {
  return request(`/${id}`, {
    method: "DELETE",
  });
}

// Semantic search
export function searchMovies(query, signal) {
  return request(`/search?query=${encodeURIComponent(query)}`, {
    signal,
  });
}

// Similar movies
export function getSimilarMovies(id, signal) {
  return request(`/${encodeURIComponent(id)}/similar`, {
    signal,
  });
}
