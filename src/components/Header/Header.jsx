import React, { useState, useEffect } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      image: "/src/assets/Header-Slider-Image/The life of A Showgirl.png",
    },
    {
      id: 2,
      image: "/src/assets/Header-Slider-Image/E MO TION.png",
      background: ""
    },
    {
      id: 3,
      image: "/src/assets/Header-Slider-Image/HMHAS Pt3.png",
    },
    {
      id: 4,
      image: "/src/assets/Header-Slider-Image/Wishbone.png",
    },
    {
      id: 5,
      image: "/src/assets/Header-Slider-Image/MAYHEM.png",
    }
  ];

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="header-slider">
      <div
        className="slide-container"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="slide"
            style={{ background: slide.background }}
          >
            {slide.image && (
              <img src={slide.image} alt={`Slide ${slide.id}`} className="slide-image" />
            )}
          </div>
        ))}
      </div>

      {/* Bottom Controls */}
      <div className="controls-container">
        <button onClick={prevSlide} className="control-button">
          <ChevronLeft size={16} />
        </button>

        <div className="dots-container">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`dot ${index === currentSlide ? 'dot-active' : ''}`}
            />
          ))}
        </div>

        <button onClick={nextSlide} className="control-button">
          <ChevronRight size={16} />
        </button>

        <button onClick={togglePlayPause} className="control-button play-pause-button">
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  );
};

export default Header;

