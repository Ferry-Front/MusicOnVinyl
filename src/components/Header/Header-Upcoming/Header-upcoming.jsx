import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './upcoming.css';

const AlbumCard = ({
  id,
  artist,
  title,
  price,
  originalPrice,
  image,
  hoverImage,
  tags = [],
  hoverTitle,
  genreSlug
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="up-card-container">
      <Link 
        to={`/product/${genreSlug}/${id}`} 
        className="up-card-link"
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        <div
          className={`up-card-hover ${isHovered ? 'up-hovered' : ''}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="up-image-container">
            {/* Main image */}
            <img
              src={image}
              alt={`${artist} - ${title}`}
              className={`up-image up-main-image ${isHovered && hoverImage ? 'up-fade-out' : ''}`}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x300/f0f0f0/666?text=No+Image';
              }}
            />

            {/* Hover image */}
            {hoverImage && (
              <img
                src={hoverImage}
                alt={`${artist} - ${title} (hover)`}
                className={`up-image up-hover-image ${isHovered ? 'up-fade-in' : ''}`}
                onError={(e) => {
                  e.target.src = image; // Fallback to main image
                }}
              />
            )}

            {/* Tags */}
            <div className="up-tags">
              {tags.map((tag, index) => (
                <span key={index} className={`up-tag up-tag-${tag.type}`}>
                  {tag.type === 'exclusive' ? (
                    <div className="up-exclusive-content">
                      <div className="up-exclusive-main">{tag.main}</div>
                      <div className="up-exclusive-sub">{tag.sub}</div>
                    </div>
                  ) : (
                    tag.text
                  )}
                </span>
              ))}
            </div>

            {/* Hover Title Overlay */}
            {hoverTitle && (
              <div className={`up-hover-title-overlay ${isHovered ? 'up-visible' : ''}`}>
                <span className="up-hover-title">{hoverTitle}</span>
              </div>
            )}
          </div>

          <div className="up-info">
            <h3 className="up-artist">{artist}</h3>
            <p className="up-title">{title}</p>
            <div className="up-price">
              <span className="up-current-price">{price}</span>
              {originalPrice && (
                <span className="up-original-price">{originalPrice}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

const HeaderUpcoming = ({ addToRecentlyViewed }) => {
  const albums = [
    {
      id: 3,
      artist: "Taylor Swift",
      title: "1989 (Taylor's version)",
      price: "€ 29,97",
      originalPrice: "€ 59,97",
      image: "/src/assets/Vinyls/Tester.png",
      hoverImage: "/src/assets/Vinyl Covers/1989 TV.jpg",
      genre: "Pop",
      genreSlug: "pop",
      tags: [{ type: "sale", text: "Sale" }],
      availability: "in-stock"
    },
    {
      id: 2,
      artist: "AVICII",
      title: "AVICII FOREVER",
      price: "€ 45,99",
      originalPrice: "€ 59,99",
      image: "/src/assets/Vinyls/AVICII FOREVER.png",
      hoverImage: "/src/assets/Vinyl Covers/Avicii Forever.jpg",
      genre: "Electronic",
      genreSlug: "electronic",
      tags: [{ type: "sale", text: "Sale" }],
      availability: "in-stock"
    },
    {
      id: 14,
      artist: "Carly Rae Jepsen",
      title: "E-MO-TION",
      price: "€ 29,99",
      image: "/src/assets/Vinyls/E MO TION.png",
      hoverImage: "/src/assets/Vinyl Covers/E MO TION.jpg",
      genre: "Pop",
      genreSlug: "pop",
      availability: "in-stock"
    },
    {
      id: 2,
      artist: "Metallica",
      title: "Master of Puppets",
      price: "€ 39,99",
      originalPrice: "€ 49,99",
      image: "/src/assets/Vinyls/METALLICA MASTER OF PUPPETS.png",
      hoverImage: "/src/assets/Vinyl Covers/Master Of Puppet.png",
      genre: "Metal",
      genreSlug: "metal",
      tags: [{ type: "sale", text: "Sale" }],
      availability: "in-stock"
    },
    {
      id: 3,
      artist: "The Who",
      title: "Who's Next",
      price: "€ 45,99",
      image: "/src/assets/Vinyls/THE WHO WHO'S NEXT.png",
      hoverImage: "/src/assets/Vinyl Covers/Next.jpg",
      genre: "Rock",
      genreSlug: "rock",
      availability: "in-stock"
    },
    {
      id: 9,
      artist: "The Weeknd",
      title: "Starboy",
      price: "€ 37,99",
      originalPrice: "€ 45,99",
      image: "/src/assets/Vinyls/STARBOY.png",
      hoverImage: "/src/assets/Vinyl Covers/Starboy.jpg",
      genre: "Pop",
      genreSlug: "pop",
      tags: [{ type: "sale", text: "Sale" }],
      availability: "in-stock"
    },
    {
      id: 16,
      artist: "Charli XCX",
      title: "Brat",
      price: "€ 37,99",
      image: "/src/assets/Vinyls/BRAT.png",
      hoverImage: "/src/assets/Vinyl Covers/BRAT.jpg",
      genre: "Pop",
      genreSlug: "pop",
      availability: "in-stock"
    },
    {
      id: 6,
      artist: "Lady Gaga",
      title: "MAyhem",
      price: "€ 39,99",
      image: "/src/assets/Vinyls/MAYHEM.png",
      hoverImage: "/src/assets/Vinyl Covers/Mayhem.jpg",
      genre: "Pop",
      genreSlug: "pop",
      availability: "in-stock"
    },
    {
      id: 18,
      artist: "Billie Eilish",
      title: "Hit me Hard and Soft",
      price: "€ 39,99",
      image: "/src/assets/Vinyls/HMHAS.png",
      hoverImage: "/src/assets/Vinyl Covers/HMHAS.jpg",
      genre: "Pop",
      genreSlug: "pop",
      availability: "in-stock"
    },
    {
      id: 4,
      artist: "Black Sabbath",
      title: "Black Sabbath",
      price: "€ 39,99",
      image: "/src/assets/Vinyls/BLACK SABBATH.png",
      hoverImage: "/src/assets/Vinyl Covers/Black Sabbath.jpg",
      genre: "Rock",
      genreSlug: "rock",
      availability: "in-stock"
    },
    {
      id: 5,
      artist: "Barbara Pravi",
      title: "On N'enferme Pas Les Oiseaux",
      price: "€ 39,99",
      image: "/src/assets/Vinyls/ON N'ENFERME PAS LES OISEAUX.png",
      hoverImage: "/src/assets/Vinyl Covers/OISEAUX.jpg",
      genre: "Indie",
      genreSlug: "indie",
      availability: "in-stock"
    },
    {
      id: 19,
      artist: "Ariana Grande",
      title: "Eternal Sunshine",
      price: "€ 39,99",
      image: "/src/assets/Vinyls/ETHERNAL SUNSHINE DELUXE.png",
      hoverImage: "/src/assets/Vinyl Covers/Ethernal Sunshine.jpg",
      genre: "Pop",
      genreSlug: "pop",
      availability: "in-stock"
    },
    {
      id: 20,
      artist: "Taylor Swift",
      title: "The Life Of a Showgirl",
      price: "€49,99",
      image: "/src/assets/Vinyls/THE LIFE OF A SHOWGIRL.png",
      hoverImage: "/src/assets/Vinyl Covers/The Life Of A Showgirl.png",
      tags: [{ type: "pre-order", text: "Pre-Order" }],
      genre: "Pop",
      genreSlug: "pop",
      availability: "pre-order",
      description: "Upcoming album from Taylor Swift..."
    }
  ];

  // Handle click to add to recently viewed
  const handleAlbumClick = (album) => {
    if (addToRecentlyViewed) {
      addToRecentlyViewed({
        id: album.id,
        genreSlug: album.genreSlug,
        artist: album.artist,
        title: album.title,
        price: album.price,
        image: album.image,
        hoverImage: album.hoverImage,
        originalPrice: album.originalPrice,
        tags: album.tags,
        availability: album.availability,
        genre: album.genre
      });
    }
  };

  return (
    <div className="up-releases">
      <div className="up-releases-header">
        <h1>Upcoming Releases</h1>
        <Link to="/pre-order" className="up-view-all-btn">
          View all
        </Link>
      </div>

      <div className="up-grid">
        {albums.map((album, index) => (
          <div key={`${album.genreSlug}-${album.id}-${index}`} onClick={() => handleAlbumClick(album)}>
            <AlbumCard {...album} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeaderUpcoming;