import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getRecentlyViewed } from '../../utils/recentlyViewed';

const RecentlyViewedSection = ({ onAlbumClick }) => {
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredAlbum, setHoveredAlbum] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const [itemsPerView, setItemsPerView] = useState(6);
  const [itemWidth, setItemWidth] = useState(160);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [isMobile, setIsMobile] = useState(false);

  // Calculate items per view and item width based on screen size
  useEffect(() => {
    const calculateViewSettings = () => {
      const screenWidth = window.innerWidth;
      const isTabletOrMobile = screenWidth < 1000;
      setIsMobile(isTabletOrMobile);
      
      // Different padding for mobile/tablet vs desktop
      const padding = isTabletOrMobile ? 40 : 120; // 20px each side for mobile, 60px for desktop
      const availableWidth = screenWidth - padding;
      
      let items, gap, minItemWidth;
      
      if (screenWidth <= 480) {
        items = 2;
        gap = 16;
        minItemWidth = 140; // Minimum width for mobile
      } else if (screenWidth <= 600) {
        items = 2;
        gap = 20;
        minItemWidth = 160;
      } else if (screenWidth <= 768) {
        items = 3;
        gap = 20;
        minItemWidth = 150;
      } else if (screenWidth <= 1000) {
        items = 4;
        gap = 24;
        minItemWidth = 160;
      } else if (screenWidth <= 1200) {
        items = 5;
        gap = 32;
        minItemWidth = 160;
      } else {
        items = 6;
        gap = 40;
        minItemWidth = 160;
      }
      
      // Calculate item width ensuring no partial albums
      const totalGapWidth = (items - 1) * gap;
      let calculatedItemWidth = Math.floor((availableWidth - totalGapWidth) / items);
      
      // Ensure minimum width and adjust items if necessary
      if (calculatedItemWidth < minItemWidth) {
        items = Math.max(1, Math.floor((availableWidth + gap) / (minItemWidth + gap)));
        const newTotalGapWidth = (items - 1) * gap;
        calculatedItemWidth = Math.floor((availableWidth - newTotalGapWidth) / items);
      }
      
      // Final container width calculation
      const finalContainerWidth = (calculatedItemWidth * items) + ((items - 1) * gap);
      
      return { 
        items, 
        width: calculatedItemWidth,
        gap,
        containerWidth: Math.min(finalContainerWidth, availableWidth)
      };
    };

    const handleResize = () => {
      const settings = calculateViewSettings();
      setItemsPerView(settings.items);
      setItemWidth(settings.width);
      setContainerWidth(settings.containerWidth);
      setCurrentIndex(0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const loadRecentlyViewed = () => {
      const items = getRecentlyViewed();
      setRecentlyViewed(items);
      setCurrentIndex(0);
    };

    loadRecentlyViewed();

    const handleUpdate = () => {
      loadRecentlyViewed();
    };

    window.addEventListener('recentlyViewedUpdated', handleUpdate);
    
    return () => {
      window.removeEventListener('recentlyViewedUpdated', handleUpdate);
    };
  }, []);

  // Create carousel array for infinite scroll
  const createCarouselArray = () => {
    if (recentlyViewed.length === 0) return [];
    
    if (recentlyViewed.length <= itemsPerView) {
      return recentlyViewed;
    }
    
    const itemsToAdd = itemsPerView;
    const carouselArray = [
      ...recentlyViewed.slice(-itemsToAdd),
      ...recentlyViewed,
      ...recentlyViewed.slice(0, itemsToAdd)
    ];
    
    return carouselArray;
  };

  const carouselArray = createCarouselArray();
  const totalItems = recentlyViewed.length;
  const showArrows = totalItems > itemsPerView;

  // Calculate gap dynamically
  const gap = itemsPerView === 6 ? 40 : 
              itemsPerView === 5 ? 32 : 
              itemsPerView === 4 ? 24 : 
              itemsPerView === 3 ? 20 : 
              itemsPerView === 2 ? (window.innerWidth <= 480 ? 16 : 20) : 16;

  const nextSlide = () => {
    if (isAnimating || !showArrows) return;
    
    setIsAnimating(true);
    
    const nextIndex = currentIndex + 1;
    if (nextIndex >= totalItems + itemsPerView) {
      setTimeout(() => {
        setCurrentIndex(itemsPerView);
      }, 300);
      setCurrentIndex(nextIndex);
    } else {
      setCurrentIndex(nextIndex);
    }
    
    setTimeout(() => setIsAnimating(false), 400);
  };

  const prevSlide = () => {
    if (isAnimating || !showArrows) return;
    
    setIsAnimating(true);
    
    const prevIndex = currentIndex - 1;
    if (prevIndex < itemsPerView) {
      setTimeout(() => {
        setCurrentIndex(totalItems + itemsPerView - 1);
      }, 300);
      setCurrentIndex(prevIndex);
    } else {
      setCurrentIndex(prevIndex);
    }
    
    setTimeout(() => setIsAnimating(false), 400);
  };

  useEffect(() => {
    if (showArrows && currentIndex === 0) {
      setCurrentIndex(itemsPerView);
    }
  }, [totalItems, itemsPerView, showArrows, currentIndex]);

  const handleAlbumClick = (album) => {
    navigate(`/product/${album.genreSlug}/${album.id}`);
    if (onAlbumClick) {
      onAlbumClick(album);
    }
  };

  const handleImageError = (e, fallbackSrc) => {
    if (fallbackSrc) {
      e.target.src = fallbackSrc;
    } else {
      e.target.src = 'https://via.placeholder.com/200x200/f0f0f0/666?text=No+Image';
    }
  };

  if (recentlyViewed.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: isMobile ? '40px 20px' : '60px 20px', 
        maxWidth: '600px', 
        margin: '0 auto' 
      }}>
        <h2 style={{ 
          fontSize: isMobile ? '1.25rem' : '1.5rem', 
          fontWeight: 700, 
          color: '#1a1a1a', 
          margin: '0 0 16px 0',
          fontFamily: "'Poppins', sans-serif"
        }}>
          RECENTLY VIEWED
        </h2>
        <p style={{ 
          fontSize: isMobile ? '0.9rem' : '1rem', 
          color: '#666', 
          lineHeight: 1.5, 
          margin: 0,
          fontFamily: "'Poppins', sans-serif"
        }}>
          No recently viewed albums yet. Start exploring to see your viewing history here!
        </p>
      </div>
    );
  }

  const translateX = showArrows ? currentIndex * (itemWidth + gap) : 0;

  // Dynamic styling based on screen size
  const containerPadding = isMobile ? '30px 20px' : '40px 60px';
  const headerMarginBottom = isMobile ? '24px' : '40px';

  const arrowIconSize = isMobile ? 20 : 24;

  return (
    <div style={{
      maxWidth: isMobile ? 'none' : '1700px',
      margin: '0 auto',
      padding: containerPadding,
      fontFamily: "'Poppins', sans-serif",
      position: 'relative'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: headerMarginBottom
      }}>
        <h2 style={{
          fontSize: isMobile ? '1.25rem' : '1.5rem',
          fontWeight: 700,
          color: '#1a1a1a',
          margin: 0,
          textAlign: 'center',
          letterSpacing: '0.5px',
          fontFamily: "'Poppins', sans-serif"
        }}>
          RECENTLY VIEWED
        </h2>
      </div>

      {/* Carousel Wrapper */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        minHeight: isMobile ? '220px' : '300px',
        justifyContent: 'center'
      }}>
        {/* Left Arrow */}
        {showArrows && (
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            style={{
              background: 'rgba(0, 0, 0, 0.8)',
              border: '2px solid #333',
              color: 'white',
              borderRadius: '50%',
              width: `30px`,
              height: `30px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: isAnimating ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              zIndex: 10,
              position: 'absolute',
              left: isMobile ? '-5px' : '0px',
              transform: 'translateY(-50%)',
              top: '40%',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
              opacity: isAnimating ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!isAnimating) {
                e.target.style.background = 'rgba(0, 0, 0, 0.9)';
                e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(0, 0, 0, 0.8)';
              e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.3)';
            }}
          >
            <ChevronLeft size={arrowIconSize} />
          </button>
        )}

        {/* Carousel Content */}
        <div 
          ref={containerRef}
          style={{
            width: `${containerWidth}px`,
            overflow: 'hidden',
            position: 'relative',
            margin: showArrows ? '0 auto' : '0 auto',
            display: 'flex',
            justifyContent: totalItems < itemsPerView ? 'center' : 'flex-start'
          }}
        >
          <div 
            style={{
              display: 'flex',
              gap: `${gap}px`,
              willChange: 'transform',
              transform: `translateX(-${translateX}px)`,
              transition: isAnimating ? 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
              width: totalItems < itemsPerView ? 'auto' : undefined
            }}
          >
            {carouselArray.map((album, index) => {
              const albumKey = `${album.genreSlug}-${album.id}-${index}-${album.viewedAt || ''}`;
              const isHovered = hoveredAlbum === `${album.genreSlug}-${album.id}-${index}` && !isMobile;
              
              return (
                <div
                  key={albumKey}
                  onClick={() => handleAlbumClick(album)}
                  onMouseEnter={() => !isMobile && setHoveredAlbum(`${album.genreSlug}-${album.id}-${index}`)}
                  onMouseLeave={() => setHoveredAlbum(null)}
                  style={{ 
                    flex: `0 0 ${itemWidth}px`,
                    cursor: 'pointer',
                    transformOrigin: 'center',
                    position: 'relative',
                    transition: 'transform 0.1s ease'
                  }}
                >
                  {/* Album Cover */}
                  <div style={{
                    position: 'relative',
                    width: `${itemWidth}px`,
                    height: `${itemWidth}px`,
                    overflow: 'hidden',
                    background: '#fff',
                    borderRadius: '4px',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    <div style={{
                      position: 'relative',
                      width: '100%',
                      height: '100%'
                    }}>
                      <img
                        src={album.image}
                        alt={`${album.artist} - ${album.title}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'opacity 0.3s ease',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          opacity: isHovered ? 0 : 1
                        }}
                        onError={(e) => handleImageError(e)}
                      />
                      {!isMobile && (
                        <img
                          src={album.hoverImage || album.image}
                          alt={`${album.artist} - ${album.title} - Back cover`}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'opacity 0.3s ease',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            opacity: isHovered ? 1 : 0
                          }}
                          onError={(e) => handleImageError(e, album.image)}
                        />
                      )}
                    </div>
                  </div>

                  {/* Album Info */}
                  <div style={{
                    textAlign: 'left',
                    padding: isMobile ? '8px 0' : '12px 0',
                    minHeight: isMobile ? '55px' : '70px'
                  }}>
                    <h3 style={{
                      fontSize: isMobile ? '0.8rem' : '0.95rem',
                      fontWeight: 600,
                      margin: '0 0 4px 0',
                      color: '#1a1a1a',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      lineHeight: 1.3,
                      fontFamily: "'Poppins', sans-serif"
                    }}>
                      {album.artist}
                    </h3>
                    <p style={{
                      fontSize: isMobile ? '0.7rem' : '0.85rem',
                      margin: '0 0 6px 0',
                      lineHeight: 1.4,
                      color: '#666',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      fontFamily: "'Poppins', sans-serif"
                    }}>
                      {album.title}
                    </p>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '4px',
                      lineHeight: 1.3
                    }}>
                      <span style={{
                        fontSize: isMobile ? '0.8rem' : '0.95rem',
                        fontWeight: 700,
                        color: '#1a1a1a',
                        margin: 0,
                        fontFamily: "'Poppins', sans-serif"
                      }}>
                        {album.price}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Arrow */}
        {showArrows && (
          <button
            onClick={nextSlide}
            disabled={isAnimating}
            style={{
              background: 'rgba(0, 0, 0, 0.8)',
              border: '2px solid #333',
              color: 'white',
              borderRadius: '50%',
              width: `30px`,
              height: `30px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: isAnimating ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              zIndex: 10,
              position: 'absolute',
              right: isMobile ? '-5px' : '0px',
              transform: 'translateY(-50%)',
              top: '40%',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
              opacity: isAnimating ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!isAnimating) {
                e.target.style.background = 'rgba(0, 0, 0, 0.9)';
                e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(0, 0, 0, 0.8)';
              e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.3)';
            }}
          >
            <ChevronRight size={arrowIconSize} />
          </button>
        )}
      </div>
    </div>
  );
};

export default RecentlyViewedSection;