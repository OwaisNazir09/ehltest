import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  useGetProjectsQuery,
  useGetProjectDetailQuery,
  useGetClientsQuery
} from '../services/api';
import ViewProjectSkeletonLoader from '../skeltonloaders/ViewProjectSkeletonLoader';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Modal from 'react-modal';
Modal.setAppElement('#root');

const IMG_BASE_URL = import.meta.env.VITE_IMGURL;

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 768 }, items: 2 },
  mobile: { breakpoint: { max: 768, min: 0 }, items: 1 },
};

function ViewProjectDetail() {
  const { id } = useParams();

  const { data: allEvents, isLoading: isLoadingAll, error: errorAll } = useGetProjectsQuery();
  const { data: eventDetail, isLoading: isLoadingDetail, error: errorDetail } = useGetProjectDetailQuery(id);
  const { data: partners } = useGetClientsQuery();

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isMobile, setMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => setMobile(window.innerWidth <= 768);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const openModal = (index) => {
    setCurrentImageIndex(index);
    setModalIsOpen(true);
  };
  const closeModal = () => setModalIsOpen(false);
  const goNext = () => setCurrentImageIndex((prev) => (prev + 1) % imageList.length);
  const goPrev = () => setCurrentImageIndex((prev) => (prev - 1 + imageList.length) % imageList.length);

  if (isLoadingAll || isLoadingDetail) return <ViewProjectSkeletonLoader />;
  if (errorAll || errorDetail) return <p>Error loading data.</p>;

  const event = eventDetail?.Event;
  if (!event) return <p>Project not found.</p>;

  const imageList = Array.isArray(event.filenames) ? event.filenames : [event.filenames];

  return (
    <>
      {/* Breadcrumb Section */}
      <section className="page-title page-titlse-1" style={{ width: '100%', position: 'relative' }}>
        <div className="page-title-wrap" style={{ position: 'relative', width: '100%', height: '250px', overflow: 'hidden', display: 'flex', alignItems: 'center', backgroundColor: '#000' }}>
          <img
            src="/assets/images/about/fitout-works.jpg"
            alt="Background"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 1 }}
          />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: 2 }} />
          <div className="container" style={{ position: 'relative', zIndex: 3, color: 'white' }}>
            <div className="row">
              <div className="col-12">
                <div className="title" style={{ marginTop: 70 }}>
                  <h1 className="title-heading">Project Detail</h1>
                  <p className="title-desc">Home / View Projects / {event.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail */}
      <section className="project-single pt-5" id="project-single">
        <div className="project-intro">
          <div className="container">
            <div className="row">
              <div className="project-img">
                {imageList[0] && (
                  <img
                    src={`${IMG_BASE_URL}${imageList[0]}`}
                    alt="project"
                    style={{ width: '100%', maxHeight: '380px', objectFit: 'cover' }}
                  />
                )}
                <div className="project-panel">
                  <div className="project-panel-holder">
                    <div className="project-content">
                      <div className="project-cat"><span>Event Date</span></div>
                      <div className="project-title"><h4>{event.name}</h4></div>
                      <div className="project-desc"><p>{event.eventdate}</p></div>
                      <div className="project-more">
                        <Link className="btn btn--primary" to="/contact">
                          Get In Touch <i className="energia-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="project-overview project-overview-1">
          <div className="container">
            <div className="heading heading-20">
              <div className="row">
                <div className="col-12">
                  <p className="heading-subtitle">The Overview</p>
                  <h2 className="heading-title">{event.name}</h2>
                </div>
              </div>
              <div className="row">
                <div className="col-12">
                  <div className="heading-desc" dangerouslySetInnerHTML={{ __html: event.description }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Carousel */}
      <div className="container my-0">
        <Carousel
  responsive={responsive}
  infinite
  autoPlay
  autoPlaySpeed={4000}
  keyBoardControl
  showDots={false}
  arrows
  containerClass="carousel-container"
  itemClass="carousel-item-padding-40-px"
>
  {imageList.map((imgPath, index) => (
    <div
      key={index}
      className="card shadow-sm border-0"
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        cursor: "pointer",
        height: "500px",
        margin: "10px",
      }}
      onClick={() => openModal(index)}
    >
      <img
        src={`${IMG_BASE_URL}${imgPath}`}
        alt={`Event Image ${index + 1}`}
        className="card-img-top"
        style={{
          height: "100%",          
          width: "100%",          
          objectFit: "cover",
          borderRadius: "12px",    
          transition: "transform 0.3s ease",
        }}
      />
    </div>
  ))}
</Carousel>

      </div>
{/* Related Projects */}
<section
  className="projects projects-standard projects-standard-2 mt-5"
  id="projects-standard-2"
  style={{ paddingBottom: "40px", background: "#fafafa" }}
>
  <div className="container">
    {/* Heading */}
    <div className="heading heading-21 text-center mb-5">
      <div className="row">
        <div className="col-12 col-lg-6 offset-lg-3">
          <h2 className="heading-title" style={{ fontWeight: "600" }}>
            Explore All Projects
          </h2>
          <p style={{ fontSize: "15px", color: "#666", marginTop: "8px" }}>
            Discover our latest work and featured projects.
          </p>
        </div>
      </div>
    </div>

    {/* Carousel */}
    <Carousel
      responsive={responsive}
      infinite
      autoPlay
      autoPlaySpeed={4000}
      keyBoardControl
      containerClass="carousel-container"
      itemClass="px-2"
    >
      {allEvents?.Events?.map((proj, idx) => (
        <div key={idx} style={{ paddingBottom: "15px" }}>
          <div
            className="project-panel shadow-sm rounded-3"
            style={{
              width: "100%",
              height: "550px",
              borderRadius: "12px",
              boxShadow: "0 6px 26px rgba(0,0,0,0.1)",
              cursor: "pointer",
              backgroundColor: "#fff",

              overflow: "hidden",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              display: "flex",
              flexDirection: "column",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.1)";
            }}
          >
            {/* Image section */}
            <div
              className="project-img"
              style={{
                height: "470px",
                flexShrink: 0,
                position: "relative",
              }}
            >
              <Link className="link" to={`/view-projects/${proj.id}`}></Link>
              <img
                src={`${IMG_BASE_URL}${proj.filenames}`}
                alt={proj.name}
                style={{
                  height: "100%",
                  width: "100%",
                  objectFit: "cover",
                  borderTopLeftRadius: "12px",
                  borderTopRightRadius: "12px",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>

            {/* Title section */}
            <div
              className="project-content p-3"
              style={{
                flexShrink: 0,
                backgroundColor: "#fff",
                textAlign: "center",
              }}
            >
              <div className="project-title">
                <h4 style={{ fontSize: "16px", margin: 0 }}>
                  <Link
                    to={`/view-projects/${proj.id}`}
                    style={{
                      textDecoration: "none",
                      color: "#222",
                      fontWeight: "500",
                    }}
                  >
                    {proj.name}
                  </Link>
                </h4>
              </div>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  </div>
</section>

      {/* Partners Section */}
        
      <section className="partners-section py-3" id="partners">
        <div className="container" style={{
   
        borderRadius: isMobile ? '20px' : '20px',
        padding: isMobile ? '15px' : '30px 0',
        boxShadow: isMobile ? '0 6px 10px rgba(0,0,0,0.25)' : '0 2px 6px rgba(0,0,0,0.25)',
        transition: 'all 0.3s ease',
      }}>
       <div className="heading text-center mb-6">
          <h2 className="heading-title" style={{ color: isMobile ? '#0a0a0aff' : '#000' }}>Our Partners</h2>
        </div>
          {isMobile ? (
            <div className="row g-3">
              {partners?.partner?.map((p, idx) => (
                <div key={p.id || idx} className="col-6">
                  <div className="d-flex align-items-center justify-content-center p-4" style={{ background: '#fff', borderRadius: '15px', transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: p.link ? 'pointer' : 'default', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                      <img src={`${IMG_BASE_URL}${p.filename}`} alt={p.title} style={{ height: '50px', width: '100%', objectFit: 'contain', margin: '0 auto' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Carousel responsive={{ desktop: { breakpoint: { max: 3000, min: 1024 }, items: 5 }, tablet: { breakpoint: { max: 1024, min: 768 }, items: 3 }, mobile: { breakpoint: { max: 768, min: 0 }, items: 2 } }} infinite autoPlay autoPlaySpeed={3000} keyBoardControl containerClass="carousel-container" itemClass="px-3">
              {partners?.partner?.map((p, idx) => (
                <div key={p.id || idx} className="partner-card d-flex align-items-center justify-content-center p-3 rounded-4 shadow-sm" style={{ background: '#fff', borderRadius: '15px', transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: p.link ? 'pointer' : 'default', boxShadow: '0 6px 18px rgba(0,0,0,0.25)' }}>
                  <img src={`${IMG_BASE_URL}${p.filename}`} alt={p.title} style={{ height: '80px', width: '100%', objectFit: 'contain', display: 'block', margin: '0 auto', transition: 'transform 0.3s ease' }} />
                </div>
              ))}
            </Carousel>
          )}
        </div>

        <style>
          {`
            .partner-card:hover,
            .row .col-6 div:hover {
              transform: translateY(-5px);
              box-shadow: 0 12px 30px rgba(0,0,0,0.95);
            }
          `}
        </style>
      </section>

      {/* Fullscreen Modal */}
      <Modal isOpen={modalIsOpen} onRequestClose={closeModal} contentLabel="Image Preview" style={{ overlay: { backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999 }, content: { inset: '50px', background: 'transparent', border: 'none', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' } }}>
        <div style={{ position: 'relative', width: '100%', textAlign: 'center' }}>
          <button onClick={closeModal} style={{ position: 'absolute', top: 10, right: 20, fontSize: '2rem', background: 'none', color: '#fff', border: 'none', cursor: 'pointer' }}>&times;</button>
          <button onClick={goPrev} style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', fontSize: '2rem', background: 'none', color: '#fff', border: 'none', cursor: 'pointer' }}>‹</button>
          <img src={`${IMG_BASE_URL}${imageList[currentImageIndex]}`} alt={`Fullscreen ${currentImageIndex + 1}`} style={{ maxHeight: '90vh', maxWidth: '90vw', objectFit: 'contain', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }} />
          <button onClick={goNext} style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', fontSize: '2rem', background: 'none', color: '#fff', border: 'none', cursor: 'pointer' }}>›</button>
        </div>
      </Modal>
    </>
  );
}

export default ViewProjectDetail;
