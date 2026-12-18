import { useState } from 'react';

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState('');
  function handleSubmit(event) {
    event.preventDefault();
    if (query.trim()) 
      onSearch(query.trim());
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">Embeddings in practice</p>
        <h1>Search by meaning, not keywords.</h1>
        <p className="hero-copy">
          Describe the kind of movie you want. MovieMatch embeds your sentence,
          compares it with locally stored movie vectors, and returns the nearest matches.
        </p>
        <form className="search-box" onSubmit={handleSubmit}>
          <input type="text" autoComplete="off" required value={query}
            aria-label="Describe a movie" onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. someone alone far from Earth trying to survive" />
          <button className="primary-button" type="submit">Semantic Search</button>
        </form>
        <div className="example">
          Try: “a student fighting academic pressure”, “a journey of self discovery”,
          or “revenge against criminals”.
        </div>
      </div>
    </section>
  );
}
