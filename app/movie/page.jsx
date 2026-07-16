'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function MoviePage() {
  const router = useRouter();
  const [selectedMovie, setSelectedMovie] = useState('');

  const movies = ['Spiderman-brandnew-day', 'Supergal', 'The-odesey'];

  function handleNext() {
    router.push('/time');
  }

  return (
    <div className="card">
      <h1>Pick a movie swiri</h1>

      <select
        value={selectedMovie}
        onChange={(e) => setSelectedMovie(e.target.value)}
      >
        <option value="">Choose a movie</option>
        {movies.map((movie) => (
          <option key={movie} value={movie}>
            {movie}
          </option>
        ))}
      </select>

      {selectedMovie && (
        <button onClick={handleNext} className="continue-btn" style={{ marginTop: '20px' }}>
          Continue
        </button>
      )}
    </div>
  );
}