import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Collective.css';

const VinylCarouselCollected = ({ data = null, genreSlug = null }) => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hoveredAlbum, setHoveredAlbum] = useState(null);
    const [hoveredText, setHoveredText] = useState(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [collectiveWithNavigation, setCollectiveWithNavigation] = useState([]);
    const [screenSize, setScreenSize] = useState('desktop');

    // Check screen size for responsive behavior
    useEffect(() => {
        const checkScreenSize = () => {
            const width = window.innerWidth;
            if (width <= 480) {
                setScreenSize('mobile');
            } else if (width <= 768) {
                setScreenSize('tablet');
            } else if (width <= 1024) {
                setScreenSize('small-desktop');
            } else {
                setScreenSize('desktop');
            }
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    // Load data from genre or use provided data
    useEffect(() => {
        const loadData = () => {
            if (data && data.length > 0) {
                setCollectiveWithNavigation(data);
                return;
            }

            // Default collected data matching your genreData.js structure
            const fullCollectedData = [
                {
                    id: 1,
                    artist: "Taylor Swift",
                    title: "Midnights",
                    price: "€49,99",
                    defaultImage: "/src/assets/Vinyls/MIDNIGTHS.png",
                    hoverImage: "/src/assets/Vinyl Covers/Midnights.jpg",
                    genreSlug: "pop",
                    genre: "Pop",
                    availability: "in-stock",
                    tags: [],
                    description: "Taylor Swift's introspective midnight album..."
                },
                {
                    id: 4,
                    artist: "Lady GAGA",
                    title: "The Fame",
                    price: "€29,99",
                    defaultImage: "/src/assets/Vinyls/THE FAME.png",
                    hoverImage: "/src/assets/Vinyl Covers/The Fame.jpg",
                    genreSlug: "pop",
                    genre: "Pop",
                    availability: "in-stock",
                    tags: [],
                    description: "Debut album from Lady Gaga..."
                },
                {
                    id: 7,
                    artist: "Dua Lipa",
                    title: "Radical Optimism",
                    price: "€23,99",
                    defaultImage: "/src/assets/Vinyls/RADICAL OPTIMISM.png",
                    hoverImage: "/src/assets/Vinyl Covers/Radical Optimism.jpg",
                    genreSlug: "pop",
                    genre: "Pop",
                    availability: "in-stock",
                    tags: [],
                    description: "Dua Lipa's optimistic pop album..."
                },
                {
                    id: 8,
                    artist: "The Weeknd",
                    title: "After Hours",
                    price: "€34,99",
                    defaultImage: "/src/assets/Vinyls/AFTER HOURS.png",
                    hoverImage: "/src/assets/Vinyl Covers/After Hours.jpg",
                    genreSlug: "pop",
                    genre: "Pop",
                    availability: "in-stock",
                    tags: [],
                    description: "The Weeknd's introspective album..."
                },
                {
                    id: 10,
                    artist: "Conan Gray",
                    title: "Superache",
                    price: "€29,99",
                    defaultImage: "/src/assets/Vinyls/HEARTACHE.png",
                    hoverImage: "/src/assets/Vinyl Covers/Superache.jpg",
                    genreSlug: "pop",
                    genre: "Pop",
                    availability: "in-stock",
                    tags: [],
                    description: "Conan Gray's emotional pop album..."
                },
                {
                    id: 11,
                    artist: "Lana Del Rey",
                    title: "Born to Die",
                    price: "€25,99",
                    defaultImage: "/src/assets/Vinyls/BORN TO DIE.png",
                    hoverImage: "/src/assets/Vinyl Covers/Born to Die.jpg",
                    genreSlug: "pop",
                    genre: "Pop",
                    availability: "in-stock",
                    tags: [],
                    description: "Lana Del Rey's debut studio album..."
                },
                {
                    id: 12,
                    artist: "Jung Kook",
                    title: "Golden",
                    price: "€22,99",
                    defaultImage: "/src/assets/Vinyls/GOLDEN.png",
                    hoverImage: "/src/assets/Vinyl Covers/Golden.jpg",
                    genreSlug: "pop",
                    genre: "Pop",
                    availability: "in-stock",
                    tags: [],
                    description: "Jung Kook's solo debut album..."
                },
                {
                    id: 4,
                    artist: "Vacations",
                    title: "Changes",
                    price: "€26,99",
                    defaultImage: "/src/assets/Vinyls/CHANGES.png",
                    hoverImage: "/src/assets/Vinyl Covers/Vacations Changes.png",
                    genreSlug: "indie",
                    genre: "Indie",
                    availability: "in-stock",
                    tags: [],
                    description: "Indie dreamy sounds from Vacations..."
                }
            ];

            setCollectiveWithNavigation(fullCollectedData);
        };

        loadData();
    }, [data, genreSlug]);

    const totalItems = collectiveWithNavigation.length;
    const ITEMS_PER_VIEW = 5;

    const nextSlide = () => {
        if (isAnimating || totalItems === 0) return;
        
        setIsAnimating(true);
        setCurrentIndex((prev) => (prev + 1) % totalItems);
        setTimeout(() => setIsAnimating(false), 400);
    };

    const prevSlide = () => {
        if (isAnimating || totalItems === 0) return;
        
        setIsAnimating(true);
        setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
        setTimeout(() => setIsAnimating(false), 400);
    };

    const handleImageError = (e, fallbackSrc = null) => {
        if (fallbackSrc && e.target.src !== fallbackSrc) {
            e.target.src = fallbackSrc;
        } else {
            e.target.src = 'https://via.placeholder.com/260x260/f0f0f0/666?text=No+Image';
        }
    };

    const handleAlbumClick = (album) => {
        navigate(`/product/${album.genreSlug}/${album.id}`);
    };

    // Get 5 items starting from currentIndex for desktop carousel
    const getVisibleItems = () => {
        const items = [];
        for (let i = 0; i < ITEMS_PER_VIEW; i++) {
            const index = (currentIndex + i) % totalItems;
            items.push(collectiveWithNavigation[index]);
        }
        return items;
    };

    const visibleItems = screenSize === 'desktop' ? getVisibleItems() : collectiveWithNavigation;
    const canNavigate = totalItems > ITEMS_PER_VIEW && screenSize === 'desktop';
    const isGridLayout = screenSize !== 'desktop';

    if (totalItems === 0) {
        return (
            <div className={`no-albums ${screenSize}`}>
                <p>No albums to display</p>
            </div>
        );
    }

    return (
        <div className={`vinyl-carousel-container ${screenSize}`}>
            <div className={`vinyl-carousel-header ${screenSize}`}>
                <h2 className={`vinyl-carousel-title ${screenSize}`}>
                    The Collected Series
                </h2>
                <button
                    onClick={() => navigate('/collected')}
                    className={`vinyl-carousel-view-all ${screenSize}`}
                >
                    View All
                </button>
            </div>

            {/* Grid Layout for Mobile/Tablet/Small Desktop */}
            {isGridLayout ? (
                <div className={`grid-layout ${screenSize}`}>
                    {collectiveWithNavigation.map((album, index) => {
                        const albumKey = `collected-grid-${album.genreSlug}-${album.id}-${index}`;
                        const isHovered = hoveredAlbum === albumKey;
                        
                        return (
                            <div
                                key={albumKey}
                                className={`album-item ${screenSize}`}
                                onMouseEnter={() => setHoveredAlbum(albumKey)}
                                onMouseLeave={() => setHoveredAlbum(null)}
                                onClick={() => handleAlbumClick(album)}
                            >
                                <div className="album-image-container">
                                    <div className="album-image-wrapper">
                                        <img
                                            src={album.defaultImage}
                                            alt={`${album.artist} - ${album.title}`}
                                            className={`album-image default ${isHovered ? 'hovered' : ''}`}
                                            onError={(e) => handleImageError(e)}
                                        />
                                        {album.hoverImage && album.hoverImage !== album.defaultImage && (
                                            <img
                                                src={album.hoverImage}
                                                alt={`${album.artist} - ${album.title} (Back cover)`}
                                                className={`album-image hover ${isHovered ? 'hovered' : ''}`}
                                                onError={(e) => handleImageError(e, album.defaultImage)}
                                            />
                                        )}
                                    </div>
                                </div>

                                <div className={`album-info ${screenSize}`}>
                                    <h3 
                                        className={`album-artist ${screenSize} ${hoveredText === `${albumKey}-artist` ? 'hovered' : ''}`}
                                        onMouseEnter={() => setHoveredText(`${albumKey}-artist`)}
                                        onMouseLeave={() => setHoveredText(null)}
                                    >
                                        {album.artist}
                                    </h3>
                                    <p 
                                        className={`album-title ${screenSize} ${hoveredText === `${albumKey}-title` ? 'hovered' : ''}`}
                                        onMouseEnter={() => setHoveredText(`${albumKey}-title`)}
                                        onMouseLeave={() => setHoveredText(null)}
                                    >
                                        {album.title}
                                    </p>
                                    <span className="album-price">
                                        {album.price}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                /* Desktop Carousel Layout */
                <div className="carousel-container">
                    {canNavigate && (
                        <button
                            onClick={prevSlide}
                            disabled={isAnimating}
                            className="carousel-nav-button prev"
                        >
                            <ChevronLeft size={20} />
                        </button>
                    )}

                    <div className={`carousel-track ${!canNavigate ? 'no-nav' : ''}`}>
                        <div className={`carousel-items ${isAnimating ? 'animating' : ''}`}>
                            {visibleItems.map((album, index) => {
                                const albumKey = `collected-${album.genreSlug}-${album.id}-${currentIndex}-${index}`;
                                const isHovered = hoveredAlbum === albumKey;
                                
                                return (
                                    <div
                                        key={albumKey}
                                        className="carousel-album-item"
                                        onMouseEnter={() => setHoveredAlbum(albumKey)}
                                        onMouseLeave={() => setHoveredAlbum(null)}
                                        onClick={() => handleAlbumClick(album)}
                                    >
                                        <div className="carousel-album-image-container">
                                            <div className="album-image-wrapper">
                                                <img
                                                    src={album.defaultImage}
                                                    alt={`${album.artist} - ${album.title}`}
                                                    className={`album-image default ${isHovered ? 'hovered' : ''}`}
                                                    onError={(e) => handleImageError(e)}
                                                />
                                                {album.hoverImage && album.hoverImage !== album.defaultImage && (
                                                    <img
                                                        src={album.hoverImage}
                                                        alt={`${album.artist} - ${album.title} (Back cover)`}
                                                        className={`album-image hover ${isHovered ? 'hovered' : ''}`}
                                                        onError={(e) => handleImageError(e, album.defaultImage)}
                                                    />
                                                )}
                                            </div>
                                        </div>

                                        <div className="carousel-album-info">
                                            <h3 
                                                className={`carousel-album-artist ${hoveredText === `${albumKey}-artist` ? 'hovered' : ''}`}
                                                onMouseEnter={() => setHoveredText(`${albumKey}-artist`)}
                                                onMouseLeave={() => setHoveredText(null)}
                                            >
                                                {album.artist}
                                            </h3>
                                            <p 
                                                className={`carousel-album-title ${hoveredText === `${albumKey}-title` ? 'hovered' : ''}`}
                                                onMouseEnter={() => setHoveredText(`${albumKey}-title`)}
                                                onMouseLeave={() => setHoveredText(null)}
                                            >
                                                {album.title}
                                            </p>
                                            <div className="carousel-album-price-container">
                                                <span className="carousel-album-price">
                                                    {album.price}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {canNavigate && (
                        <button
                            onClick={nextSlide}
                            disabled={isAnimating}
                            className="carousel-nav-button next"
                        >
                            <ChevronRight size={20} />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default VinylCarouselCollected;