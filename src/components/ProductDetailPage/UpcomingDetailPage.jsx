import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductDetailPage.css';

const AlbumCardDetail = ({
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
    <div className="upd-card-container">
      <Link 
        to={`/product/${genreSlug}/${id}`} 
        className="upd-card-link"
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        <div
          className={`upd-card-hover ${isHovered ? 'upd-hovered' : ''}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="upd-image-container">
            {/* Main image */}
            <img
              src={image}
              alt={`${artist} - ${title}`}
              className={`upd-image upd-main-image ${isHovered && hoverImage ? 'upd-fade-out' : ''}`}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x300/f0f0f0/666?text=No+Image';
              }}
            />

            {/* Hover image */}
            {hoverImage && (
              <img
                src={hoverImage}
                alt={`${artist} - ${title} (hover)`}
                className={`upd-image upd-hover-image ${isHovered ? 'upd-fade-in' : ''}`}
                onError={(e) => {
                  e.target.src = image; // Fallback to main image
                }}
              />
            )}

            {/* Tags */}
            <div className="upd-tags">
              {tags.map((tag, index) => (
                <span key={index} className={`upd-tag upd-tag-${tag.type}`}>
                  {tag.type === 'exclusive' ? (
                    <div className="upd-exclusive-content">
                      <div className="upd-exclusive-main">{tag.main}</div>
                      <div className="upd-exclusive-sub">{tag.sub}</div>
                    </div>
                  ) : (
                    tag.text
                  )}
                </span>
              ))}
            </div>

            {/* Hover Title Overlay */}
            {hoverTitle && (
              <div className={`upd-hover-title-overlay ${isHovered ? 'upd-visible' : ''}`}>
                <span className="upd-hover-title">{hoverTitle}</span>
              </div>
            )}
          </div>

          <div className="upd-info">
            <h3 className="upd-artist">{artist}</h3>
            <p className="upd-title">{title}</p>
            <div className="upd-price">
              <span className="upd-current-price">{price}</span>
              {originalPrice && (
                <span className="upd-original-price">{originalPrice}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

const UpcomingDetailPage = ({ addToRecentlyViewed }) => {
  // Select exactly 10 albums from your existing data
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
    }
  ].slice(0, 10); // Ensure exactly 10 albums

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
    <div className="upd-releases">
      <div className="upd-releases-header">
        <h1>Upcoming Releases</h1>
        <Link to="/pre-order" className="upd-view-all-btn">
          View all
        </Link>
      </div>

      <div className="upd-grid">
        {albums.map((album, index) => (
          <div key={`upd-${album.genreSlug}-${album.id}-${index}`} onClick={() => handleAlbumClick(album)}>
            <AlbumCardDetail {...album} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingDetailPage;