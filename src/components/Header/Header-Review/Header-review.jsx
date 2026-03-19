import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './review.css';

const VinylReviewsCarousel = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const reviews = [
    { id: 1, rating: 5, title: "Warm and rich sound quality, exactly why I still buy vinyl. Pressing is flawless and packaging feels premium.", image: "/src/assets/Vinyls/BRAT.png", link: "/product/pop/16" },
    { id: 2, rating: 5, title: "Arrived perfectly packaged, no warping at all. Spins beautifully on my turntable — a true collector's piece.", image: "/src/assets/Vinyls/1989 TV.png",link: "/product/pop/3" },
    { id: 3, rating: 5, title: "The remastering is excellent. Crisp highs, deep bass, and absolutely no surface noise. Worth every cent.", image: "/src/assets/Vinyls/HMHAS.png", link: "/product/pop/18" },
    { id: 4, rating: 5, title: "Album artwork looks stunning in person. Sleeve is sturdy and the vinyl itself feels heavy and high-end.", image: "/src/assets/Vinyls/MAYHEM.png", link: "/product/rock/14" },
    { id: 5, rating: 5, title: "Plays like butter — smooth from start to finish. Reminds me why vinyl is unbeatable for immersive listening.", image: "/src/assets/Vinyls/THE LIFE OF A SHOWGIRL.png", link: "/product/pop/20" },
    { id: 6, rating: 5, title: "Customer service was great. Shipped quickly, and the sound quality exceeded my expectations. Instant favorite.", image: "/src/assets/Vinyls/ETHERNAL SUNSHINE DELUXE.png", link: "/product/pop/19" },
    { id: 7, rating: 5, title: "Color variant looks even better in real life. The pressing is super quiet — no pops or cracks, just pure music.", image: "/src/assets/Vinyls/BLACK SABBATH.png", link: "/product/rock/15" },
    { id: 8, rating: 5, title: "Finally got this album on vinyl and I'm blown away. Authentic analog warmth that streaming can't touch.", image: "/src/assets/Vinyls/E MO TION.png", link: "/product/pop/4" },
    { id: 9, rating: 5, title: "Really impressed with this pressing. Solid low end, clear mids, and it brings the vocals forward beautifully.", image: "/src/assets/Vinyls/STARBOY.png", link: "/product/pop/5" },
    { id: 10, rating: 5, title: "One of the best records in my collection. It's rare to get packaging, sound quality, and service all top-notch.", image: "/src/assets/Vinyls/AVICII FOREVER.png", link: "/product/pop/6" },
  ];

  const itemsPerPage = 5;

  // Create a very long repeated list to simulate infinite scroll (only for desktop)
  const repeatedReviews = isMobile ? reviews : Array(20).fill(reviews).flat();

  // Check if screen is mobile/tablet
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const nextSlide = useCallback(() => {
    if (!isMobile) {
      setCarouselIndex((prev) => prev + 1);
    }
  }, [isMobile]);

  const prevSlide = () => {
    if (!isMobile) {
      setCarouselIndex((prev) => (prev > 0 ? prev - 1 : repeatedReviews.length - 1));
    }
  };

  // Auto-play only on desktop
  useEffect(() => {
    if (!isMobile) {
      const autoPlayInterval = setInterval(() => {
        nextSlide();
      }, 3000);
      return () => clearInterval(autoPlayInterval);
    }
  }, [nextSlide, isMobile]);

  // Soft reset index if it grows too big (desktop only)
  useEffect(() => {
    if (!isMobile && carouselIndex > repeatedReviews.length - itemsPerPage * 2) {
      setCarouselIndex(itemsPerPage);
    }
  }, [carouselIndex, repeatedReviews.length, itemsPerPage, isMobile]);

  const renderStars = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <span
          key={i}
          className="star"
          style={{ color: i < rating ? '#b8a120ff' : '#ccc' }}
        >
          ★
        </span>
      ));
  };

  return (
    <div className="vinyl-carousel-container">
      {/* Header */}
      <div className="carousel-header">
        <h2 className="carousel-title">Vinyl Lovers' Reviews</h2>
        <div className="rating-section">
          <div className="stars-container">{renderStars(5)}</div>
          <span className="feedback-text">
            Real feedback from our customers ✅
          </span>
        </div>
      </div>

      {/* Carousel */}
      <div className="carousel-wrapper">
        {/* Left Arrow - Hidden on mobile/tablet */}
        {!isMobile && (
          <button onClick={prevSlide} className="carousel-arrow arrow-left">
            <ChevronLeft size={20} />
          </button>
        )}

        {/* Right Arrow - Hidden on mobile/tablet */}
        {!isMobile && (
          <button onClick={nextSlide} className="carousel-arrow arrow-right">
            <ChevronRight size={20} />
          </button>
        )}

        {/* Track */}
        <div className="reviews-container">
          <div
            className="reviews-track"
            style={{
              transform: isMobile ? 'none' : `translateX(-${(carouselIndex * 100) / itemsPerPage}%)`,
              transition: isMobile ? 'none' : 'transform 0.5s ease-in-out'
            }}
          >
            {repeatedReviews.map((vinyl, idx) => (
              <div key={idx} className="review-item">
                <div className="review-card">
                  {/* Stars */}
                  <div className="review-stars">{renderStars(vinyl.rating)}</div>

                  {/* Content */}
                  <div className="review-content">
                    <div className="review-title">{vinyl.title}</div>
                    {vinyl.description && (
                      <div className="review-description">
                        {vinyl.description}
                      </div>
                    )}
                  </div>

                  {/* Image */}
                  <div className="review-image-wrapper">
                    {vinyl.link ? (
                      <a
                        href={vinyl.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={vinyl.image}
                          alt={vinyl.title}
                          className="review-mini-image"
                        />
                      </a>
                    ) : (
                      <img
                        src={vinyl.image}
                        alt={vinyl.title}
                        className="review-mini-image"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VinylReviewsCarousel;