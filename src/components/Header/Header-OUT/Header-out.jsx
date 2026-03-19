import React, { useState } from 'react';
import '../Header-OUT/out.css';
import { Link } from 'react-router-dom';

const AlbumCard = ({
  id,
  artist,
  title,
  price,
  image,
  hoverImage,
  genreSlug
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="album-card-container">
      <Link 
        to={`/product/${genreSlug}/${id}`}
        className="album-card-link"
      >
        <div 
          className={`album-card-hover ${isHovered ? 'album-card-hovered' : ''}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="album-card-image-container">
            {/* Main image */}
            <img
              src={image}
              alt={`${artist} - ${title}`}
              className={`album-card-image album-card-main-image ${isHovered && hoverImage ? 'album-card-fade-out' : ''}`}
            />

            {/* Hover image - always render if it exists */}
            {hoverImage && (
              <img
                src={hoverImage}
                alt={`${artist} - ${title} (hover)`}
                className={`album-card-image album-card-hover-image ${isHovered ? 'album-card-fade-in' : ''}`}
              />
            )}
          </div>

          <div className="album-card-info">
            <h3 className="album-card-artist">{artist}</h3>
            <p className="album-card-title">{title}</p>
            <div className="album-card-price">
              <span className="album-card-current-price">{price}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

const HeaderUpcoming = () => {
  const albums = [
    {
      id: 2,
      artist: "Taylor Swift",
      title: "Folklore 'Collector's edition'",
      price: "€ 59,97",
      image: "/src/assets/Vinyls/FOLKLORE.png",
      hoverImage: "/src/assets/Vinyl Covers/Folklore.jpg",
      genreSlug: "pop" 
    },
    {
      id: 13,
      artist: "Carly Rae Jepsen",
      title: "The Loveliest Time",
      price: "€ 45,99",
      image: "/src/assets/Vinyls/THE LOVELIEST TIME.png",
      hoverImage: "/src/assets/Vinyl Covers/The Loveliest Time.jpg",
      genreSlug: "pop",
      tags: [
        { type: "sale", text: "Sale" }
      ]
    },
    {
      id: 2,
      artist: "Foster the People",
      title: "State of Mind",
      price: "€ 29,99",
      image: "/src/assets/Vinyls/STATE OF MIND.png",
      hoverImage: "/src/assets/Vinyl Covers/State Of Mind.jpg",
      genreSlug: "indie"
    },
    {
      id: 3,
      artist: "Pomme",
      title: "Les Failles",
      price: "€ 29,99",
      image: "/src/assets/Vinyls/LES FAILLES.png",
      hoverImage: "/src/assets/Vinyl Covers/Les Pailles.jpg",
      genreSlug: "indie"
    },
    {
      id: 5,
      artist: "Lady Gaga",
      title: "Born This Way",
      price: "€ 45,99",
      image: "/src/assets/Vinyls/BORN THIS WAY.png",
      hoverImage: "/src/assets/Vinyl Covers/Born This Way.jpg",
      genreSlug: "pop"
    },
    {
      id: 15,
      artist: "Charli XCX",
      title: "SUCKER",
      price: "€ 37,99",
      image: "/src/assets/Vinyls/SUCKER.png",
      hoverImage: "/src/assets/Vinyl Covers/Sucker.jpeg",
      genreSlug: "pop"
    },
    {
      id: 17,
      artist: "Lorde",
      title: "Melodrama",
      price: "€ 37,99",
      image: "/src/assets/Vinyls/MELODRAMA.png",
      hoverImage: "/src/assets/Vinyl Covers/Melodrama.jpg",
      genreSlug: "pop"
    },
    {
      id: 1,
      artist: "Silent Hill",
      title: "Heather's Lost Memory",
      price: "€ 39,99",
      image: "/src/assets/Vinyls/SILENT HILL 3 SOUNDTRACK.png",
      hoverImage: "/src/assets/Vinyl Covers/Silent Hill 3 Soundtrack.jpg",
      genreSlug: "soundtrack"
    }
  ];

  return (
    <div className="releases-container">
      <div className="releases-header">
        <h1>Out Now</h1>
        <Link to="/new-releases" className="releases-view-all-btn">
          View all
        </Link>
      </div>

      <div className="releases-grid">
        {albums.map((album, index) => (
          <AlbumCard key={index} {...album} />
        ))}
      </div>
    </div>
  );
};

export default HeaderUpcoming;