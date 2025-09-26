import React, { useState, useEffect } from "react";
import "./Hero.css"; // Kita buat file CSS khusus

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Ascend.",
      subtitle: "Bath & Body Collection",
      description:
        "Replenish your body with the goodness of our bath and body products. Soak yourself in tranquility and feel your mind rejuvenate.",
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      buttonText: "Shop Now",
      buttonLink: "#products",
    },
    {
      title: "Natural Skincare",
      subtitle: "Love Your Skin",
      description:
        "Infused with botanical extracts and nourishing oils for gentle and effective care. No harsh chemicals, just nature's goodness.",
      image:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      buttonText: "Explore Skincare",
      buttonLink: "#skincare",
    },
    {
      title: "Home Decor",
      subtitle: "Beautify Your Space",
      description:
        "Handcrafted pottery made with natural clay, showcasing earthy aesthetics. Make your home a reflection of your inner beauty.",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      buttonText: "Discover Decor",
      buttonLink: "#decor",
    },
    {
      title: "Self Care Rituals",
      subtitle: "Love Yourself Fiercely",
      description:
        "Embrace self-care, prioritize your well-being, and choose actions that nourish your mind, body, and spirit.",
      image:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      buttonText: "Learn More",
      buttonLink: "#about",
    },
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="hero" id="home">
      <div className="carousel-container">
        {/* Slides */}
        <div className="carousel-slides">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-slide ${
                index === currentSlide ? "active" : ""
              }`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="slide-overlay"></div>
              <div className="slide-content">
                <h1>{slide.title}</h1>
                <h2>{slide.subtitle}</h2>
                <p>{slide.description}</p>
                <a href={slide.buttonLink} className="cta-button">
                  {slide.buttonText}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button className="carousel-arrow prev" onClick={prevSlide}>
          ‹
        </button>
        <button className="carousel-arrow next" onClick={nextSlide}>
          ›
        </button>

        {/* Indicators */}
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
