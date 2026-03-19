import React from 'react';
import { useParams } from 'react-router-dom';
import VinylRecordsPage from '../components/VinylRecordsPage/VinylRecordsPage';
import { getGenreData, getGenreConfig } from './genreData';

const GenrePageWrapper = ({ addToCart, cartItems }) => {
  const { genreSlug } = useParams();

  const genreData = getGenreData(genreSlug);
  const genreConfig = getGenreConfig(genreSlug);

  if (!genreData.length && !genreConfig) {
    return (
      <div className="error-page">
        <div className="container">
          <h1>Genre Not Found</h1>
          <p>The genre "{genreSlug}" doesn't exist.</p>
          <a href="/">Return to Home</a>
        </div>
      </div>
    );
  }

  return (
    <VinylRecordsPage 
      genreData={genreData} 
      genreName={genreConfig.name}
      genreSlug={genreSlug}
      addToCart={addToCart}
      cartItems={cartItems}
    />
  );
};

export default GenrePageWrapper;