import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Zap, Settings, Phone, ArrowRight } from 'lucide-react';
import { useGetSliderQuery } from '../services/api';
import SliderSkeletonLoader from '../skeltonloaders/SliderSkeletonLoader';

const ICONS = [Zap, Settings, Phone];
const IMG_BASE_URL = import.meta.env.VITE_IMGURL;

const ModernHeroSlider = () => {
  const { data, isLoading, error } = useGetSliderQuery();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => setMobile(window.innerWidth <= 768);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const slides = useMemo(() => {
    if (!data?.sliderimage) return [];
    return data.sliderimage.map((item, index) => ({
      id: item.id,
      image: IMG_BASE_URL + item.filename,
      title: item.heading || 'No Title',
      subtitle: item.subheading || '',
      desc: stripHTML(item.description),
      button: { text: 'Learn More', link: item.link || '#' },
      panel: {
        icon: ICONS[index % ICONS.length],
        title: item.heading || 'Info',
        desc: stripHTML(item.description),
        link: item.link || '#',
      },
    }));
  }, [data]);

  useEffect(() => {
    if (!isAutoPlaying || slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  if (isLoading) return <SliderSkeletonLoader />;
  if (error) return <div className="text-center py-5 text-danger">Failed to load slider.</div>;
  if (!slides.length) return <div className="text-center py-5 text-warning">No slides available.</div>;

  const slide = slides[currentSlide];
  const PanelIcon = slide.panel.icon;

  const isExternalLink = (url) => /^(http|https):\/\//.test(url);

  return (
    <section className="position-relative overflow-hidden bg-dark vh-100 d-flex flex-column">
      {/* Background Image */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ zIndex: 1 }}>
        <img
          src={slide.image}
          alt={slide.title}
          className="w-100 h-100 object-fit-cover position-absolute top-0 start-0"
          loading="lazy"
          decoding="async"
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2 }}
        />
      </div>

      {/* Content */}
      <div className="position-relative container d-flex flex-column" style={{ zIndex: 10 }}>
        <div className="row align-items-center">
          {/* Left Content */}
          <article className="col-12 col-lg-7 text-white mb-4 mb-lg-0">
            <div className="hero-content text-center text-lg-start">
              {slide.subtitle && (
                <div className="d-inline-flex align-items-center gap-2 py-2 px-3 hero-badge mb-3">
                  <span className="hero-pulse-dot" aria-hidden="true"></span>
                  <span className="fw-semibold">{slide.subtitle}</span>
                </div>
              )}
              <h1 className="display-4 fw-bold hero-title">{slide.title}</h1>
              <p className="fs-6 mb-3 hero-desc">{slide.desc}</p>
              <div
                className={`d-flex flex-column flex-sm-row gap-2 ${
                  isMobile ? 'justify-content-center align-items-center text-center' : 'justify-content-start'
                }`}
              >
                {isExternalLink(slide.button.link) ? (
                  <a
                    href={slide.button.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-lg d-inline-flex align-items-center justify-content-center gap-2"
                   style={{
                      background: '#004aad',
                      color: '#fff',
                      border: '1px solid white'
                    }}

                                    >
                                      {slide.button.text} <ArrowRight size={16} />
                                    </a>
                                  ) : (
                                    <Link
                                      to={slide.button.link}
                                      className="btn btn-lg d-inline-flex align-items-center justify-content-center gap-2"
                                  style={{
                      background: '#004aad',
                      color: '#fff',
                      border: '1px solid white'
                    }}
                  >
                    {slide.button.text} <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </article>

          {/* Right Panel */}
          <aside
            className={`col-12 col-lg-5 mt-4 mt-lg-0 ${
              isMobile ? 'd-flex justify-content-center' : 'd-none d-lg-flex justify-content-end'
            }`}
          >
            <div
              className="hero-panel card border-0 shadow-lg bg-transparent text-center text-lg-start"
              style={{ maxWidth: isMobile ? '300px' : '100%' }}
            >
              <div className="card-body"
              style={{ 
    boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.8)', // white shadow border
    borderRadius: '8px'
  }}
              >
                <div className="d-flex align-items-center gap-3 mb-3 justify-content-center justify-content-lg-start">
                  <div className="hero-panel-icon d-flex align-items-center justify-content-center">
                    <PanelIcon size={28} className="text-white" />
                  </div>
                  <h3 className="h5 fw-bold text-white mb-0">{slide.panel.title}</h3>
                </div>
                <p className="text-light lh-lg">{slide.panel.desc}</p>
                {isExternalLink(slide.panel.link) ? (
                  <a
                    href={slide.panel.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none text-white d-inline-flex align-items-center gap-2"
                  >
                    Learn More <ArrowRight size={16} />
                  </a>
                ) : (
                  <Link
                    to={slide.panel.link}
                    className="text-decoration-none text-white d-inline-flex align-items-center gap-2"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Navigation */}
      <nav
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4"
        style={{ zIndex: 20 }}
        aria-label="Slider Navigation"
      >
        <div className="d-flex align-items-center hero-nav-controls p-2 gap-3">
          <button
            onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
            className="btn btn-sm hero-nav-btn"
            style={{ borderRadius: '50px' }}
            aria-label="Previous Slide"
          >
            {'<'}
          </button>
          <div className="d-flex gap-2" role="list">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`hero-dot ${idx === currentSlide ? 'active' : ''}`}
                aria-current={idx === currentSlide}
                aria-label={`Go to slide ${idx + 1}`}
                role="listitem"
              />
            ))}
          </div>
          <button
            onClick={() => goToSlide((currentSlide + 1) % slides.length)}
            className="btn btn-sm hero-nav-btn"
            style={{ borderRadius: '50px' }}
            aria-label="Next Slide"
          >
            {'>'}
          </button>
        </div>
      </nav>

      {/* Progress Bar */}
      <div className="position-absolute bottom-0 start-0 w-100 hero-progress-bg" aria-hidden="true">
        <div
          className="hero-progress-bar"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </section>
  );
};

function stripHTML(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
}

export default ModernHeroSlider;
