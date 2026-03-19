import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import "../Navbar/Navbar.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

// Navbar only needs cartItems and openCart - cart management happens in App.jsx
const Navbar = ({ cartItems = [], openCart }) => {
    const [isGenreDropdownOpen, setIsGenreDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileGenreOpen, setIsMobileGenreOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [tabletSearchQuery, setTabletSearchQuery] = useState('');
    const [mobileSearchQuery, setMobileSearchQuery] = useState('');
    const [isNavbarVisible, setIsNavbarVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isInCarouselArea, setIsInCarouselArea] = useState(false);
    
    const dropdownRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const location = useLocation();

    const toggleGenreDropdown = (e) => {
        e.preventDefault();
        setIsGenreDropdownOpen(!isGenreDropdownOpen);
    };

    const toggleMobileMenu = (e) => {
        e.preventDefault();
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setIsMobileGenreOpen(false);
    };

    const toggleMobileGenre = (e) => {
        e.preventDefault();
        setIsMobileGenreOpen(!isMobileGenreOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        setIsMobileGenreOpen(false);
    };

    const handleGenreClick = () => {
        setIsGenreDropdownOpen(false);
        setIsMobileGenreOpen(false);
        setIsMobileMenuOpen(false);
    };

    const handleMobileLinkClick = () => {
        setIsMobileMenuOpen(false);
        setIsMobileGenreOpen(false);
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleTabletSearchChange = (e) => {
        setTabletSearchQuery(e.target.value);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        console.log('Desktop search:', searchQuery);
    };

    const handleTabletSearchSubmit = (e) => {
        e.preventDefault();
        console.log('Tablet search:', tabletSearchQuery);
    };

    const handleMobileSearchChange = (e) => {
        setMobileSearchQuery(e.target.value);
    };

    const handleMobileSearchSubmit = (e) => {
        e.preventDefault();
        console.log('Mobile search:', mobileSearchQuery);
    };

    const parsePrice = (price) => {
        if (typeof price === 'number') return price;
        return parseFloat(price.replace('€', '').replace(',', '.').trim());
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => {
            const itemPrice = parsePrice(item.price);
            return total + (itemPrice * item.quantity);
        }, 0).toFixed(2);
    };

    const isActiveLink = (path) => {
        return location.pathname === path;
    };

    const isGenreActive = () => {
        return location.pathname.startsWith('/genre/');
    };

    // Scroll handler for navbar visibility
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const headerSlider = document.querySelector('.header-slider');
            const carouselHeight = headerSlider ? headerSlider.offsetHeight : 450;
            
            const inCarouselArea = currentScrollY < carouselHeight;
            setIsInCarouselArea(inCarouselArea);
            
            if (inCarouselArea) {
                if (currentScrollY > lastScrollY && currentScrollY > 100) {
                    setIsNavbarVisible(false);
                } else {
                    setIsNavbarVisible(true);
                }
            } else {
                setIsNavbarVisible(true);
            }
            
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsGenreDropdownOpen(false);
            }
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
                if (!event.target.closest('.mobile-menu-toggle')) {
                    setIsMobileMenuOpen(false);
                    setIsMobileGenreOpen(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Handle cart click - use openCart from props
    const handleCartClick = (e) => {
        e.preventDefault();
        if (openCart) {
            openCart();
        }
    };

    return (
        <nav className={`navbar ${!isNavbarVisible ? 'navbar-hidden' : ''} ${isInCarouselArea ? 'navbar-over-carousel' : 'navbar-sticky'}`}>
            <div className="navbar-container">
                {/* Mobile Menu Toggle */}
                <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
                    <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>

                {/* Left Logo */}
                <div className="navbar-left">
                    <Link to="/" onClick={handleMobileLinkClick}>
                        <img
                            src="//www.musiconvinyl.com/cdn/shop/files/og-logo_1_copy_2_4acb8f0f-e498-4714-9f42-9b697c8c9a58.webp?v=1710429029"
                            alt="Music On Vinyl Logo"
                        />
                    </Link>
                </div>

                {/* Center Menu - Desktop */}
                <div className="navbar-center desktop-menu">
                    <form className="navbar-search" onSubmit={handleSearchSubmit}>
                        <input 
                            type="text"
                            placeholder="Search" 
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </form>
                    <ul>
                        <li>
                            <Link 
                                to="/shop-all-vinyl" 
                                className={isActiveLink('/shop-all-vinyl') ? 'active' : ''}
                            >
                                SHOP ALL VINYL
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/pre-order"
                                className={isActiveLink('/pre-order') ? 'active' : ''}
                            >
                                PRE-ORDER
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/new-releases"
                                className={isActiveLink('/new-releases') ? 'active' : ''}
                            >
                                NEW RELEASES
                            </Link>
                        </li>
                        <li className={`dropdown ${isGenreDropdownOpen ? 'open' : ''}`} ref={dropdownRef}>
                            <Link 
                                to="#" 
                                className={`dropdown-toggle ${isGenreActive() ? 'active' : ''}`}
                                onClick={toggleGenreDropdown}
                            >
                                GENRE <span className="dropdown-arrow">
                                    <i className={`fa-solid ${isGenreDropdownOpen ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                                </span>
                            </Link>
                            {isGenreDropdownOpen && (
                                <div className="dropdown-menu">
                                    <div className="dropdown-column">
                                        <Link to="/genre/americana" onClick={handleGenreClick}>AMERICANA</Link>
                                        <Link to="/genre/electronic" onClick={handleGenreClick}>ELECTRONIC</Link>
                                        <Link to="/genre/jazz" onClick={handleGenreClick}>JAZZ</Link>
                                        <Link to="/genre/punk" onClick={handleGenreClick}>PUNK</Link>
                                    </div>
                                    <div className="dropdown-column">
                                        <Link to="/genre/blues" onClick={handleGenreClick}>BLUES</Link>
                                        <Link to="/genre/folk" onClick={handleGenreClick}>FOLK</Link>
                                        <Link to="/genre/metal" onClick={handleGenreClick}>METAL</Link>
                                        <Link to="/genre/reggae-dub" onClick={handleGenreClick}>REGGAE / DUB</Link>
                                    </div>
                                    <div className="dropdown-column">
                                        <Link to="/genre/classic" onClick={handleGenreClick}>CLASSICAL</Link>
                                        <Link to="/genre/funk" onClick={handleGenreClick}>FUNK</Link>
                                        <Link to="/genre/rock" onClick={handleGenreClick}>ROCK</Link>
                                        <Link to="/genre/soul" onClick={handleGenreClick}>SOUL</Link>
                                    </div>
                                    <div className="dropdown-column">
                                        <Link to="/genre/country" onClick={handleGenreClick}>COUNTRY</Link>
                                        <Link to="/genre/hip-hop-rnb" onClick={handleGenreClick}>HIP HOP / RNB</Link>
                                        <Link to="/genre/pop" onClick={handleGenreClick}>POP</Link>
                                        <Link to="/genre/soundtrack" onClick={handleGenreClick}>SOUNDTRACK</Link>
                                    </div>
                                </div>
                            )}
                        </li>
                        <li>
                            <Link 
                                to="/artists"
                                className={isActiveLink('/artists') ? 'active' : ''}
                            >
                                ARTISTS
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/collected"
                                className={isActiveLink('/collected') ? 'active' : ''}
                            >
                                COLLECTED
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/sale"
                                className={isActiveLink('/sale') ? 'active' : ''}
                            >
                                SALE
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Right Cart */}
                <div className="navbar-right">
                    <div className="cart">
                        <Link to="#" className="cart-icon" onClick={handleCartClick}>
                            <img src="https://static.thenounproject.com/png/1074958-200.png" alt="Cart" />
                            {getTotalItems() > 0 && (
                                <span className="cart-badge">{getTotalItems()}</span>
                            )}
                        </Link>
                        <div className="cart-text">
                            <strong>Cart</strong>
                            <span>€ {getTotalPrice()}</span>
                        </div>
                    </div>
                </div>

                {/* Mobile Header Search */}
                <form className="mobile-header-search" onSubmit={handleMobileSearchSubmit}>
                    <input 
                        type="text"
                        placeholder="Search" 
                        value={mobileSearchQuery}
                        onChange={handleMobileSearchChange}
                    />
                    <i className="fa-solid fa-search"></i>
                </form>

                {/* Tablet Search Bar */}
                <form className="tablet-search" onSubmit={handleTabletSearchSubmit}>
                    <input 
                        type="text"
                        placeholder="Search" 
                        value={tabletSearchQuery}
                        onChange={handleTabletSearchChange}
                    />
                    <i className="fa-solid fa-search"></i>
                </form>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`} ref={mobileMenuRef}>
                <div className="mobile-menu-content">
                    <ul className="mobile-nav-list">
                        <li>
                            <Link to="/shop-all-vinyl" onClick={handleMobileLinkClick}>
                                Shop All Vinyl
                            </Link>
                        </li>
                        <li>
                            <Link to="/pre-order" onClick={handleMobileLinkClick}>
                                Pre-Order
                            </Link>
                        </li>
                        <li>
                            <Link to="/new-releases" onClick={handleMobileLinkClick}>
                                New Releases
                            </Link>
                        </li>
                        <li>
                            <Link to="/back-in-stock" onClick={handleMobileLinkClick}>
                                Back In Stock
                            </Link>
                        </li>
                        <li className="mobile-genre-item">
                            <div className="mobile-genre-toggle" onClick={toggleMobileGenre}>
                                <span>Genre</span>
                                <i className={`fa-solid ${isMobileGenreOpen ? 'fa-angle-down' : 'fa-angle-right'}`}></i>
                            </div>
                            <div className={`mobile-genre-submenu ${isMobileGenreOpen ? 'active' : ''}`}>
                                <Link to="/genre/blues" onClick={handleGenreClick}>BLUES</Link>
                                <Link to="/genre/classic" onClick={handleGenreClick}>CLASSICAL</Link>
                                <Link to="/genre/country" onClick={handleGenreClick}>COUNTRY</Link>
                                <Link to="/genre/electronic" onClick={handleGenreClick}>ELECTRONIC</Link>
                                <Link to="/genre/folk" onClick={handleGenreClick}>FOLK</Link>
                                <Link to="/genre/funk" onClick={handleGenreClick}>FUNK</Link>
                                <Link to="/genre/hip-hop-rnb" onClick={handleGenreClick}>HIP HOP</Link>
                                <Link to="/genre/jazz" onClick={handleGenreClick}>JAZZ</Link>
                                <Link to="/genre/metal" onClick={handleGenreClick}>METAL</Link>
                                <Link to="/genre/rock" onClick={handleGenreClick}>ROCK</Link>
                                <Link to="/genre/pop" onClick={handleGenreClick}>POP</Link>
                                <Link to="/genre/punk" onClick={handleGenreClick}>PUNK</Link>
                                <Link to="/genre/reggae-dub" onClick={handleGenreClick}>REGGAE / DUB</Link>
                            </div>
                        </li>
                        <li>
                            <Link to="/collected" onClick={handleMobileLinkClick}>
                                Collected
                            </Link>
                        </li>
                        <li>
                            <Link to="/sale" onClick={handleMobileLinkClick}>
                                Sale
                            </Link>
                        </li>
                    </ul>

                    <div className="mobile-social-links">
                        <a href="#" aria-label="Facebook">
                            <i className="fab fa-facebook"></i>
                        </a>
                        <a href="#" aria-label="Instagram">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="#" aria-label="YouTube">
                            <i className="fab fa-youtube"></i>
                        </a>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={closeMobileMenu}></div>
        </nav>
    );
};

export default Navbar;