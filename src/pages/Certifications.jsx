import React from 'react';
import { useGetcertificatesQuery } from '../services/api';
import ProjectSkeletonLoader from '../skeltonloaders/CertificateSkeletonLoader';

const IMG_BASE_URL = import.meta.env.VITE_IMGURL;

function Certifications() {
  const { data, isLoading, error } = useGetcertificatesQuery();

  if (isLoading) return <ProjectSkeletonLoader />;
  if (error) return <p>Error loading certificates.</p>;

  // Extract certificates from API data
  const certificates = data?.disclosure || [];

  return (
    <>
      {/* Breadcrumb / Page Title Section */}
      <section
        className="page-title page-titlse-1"
        id="page-title"
        style={{ width: '100%', position: 'relative' }}
        aria-label="Page Title and Breadcrumb"
      >
        <div
          className="page-title-wrap"
          style={{
            position: 'relative',
            width: '100%',
            height: '250px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#000',
          }}
        >
          <img
            src="assets/images/about/fitout-works.jpg"
            alt="Background"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 2,
            }}
          ></div>

          <div
            className="container"
            style={{
              position: 'relative',
              zIndex: 3,
              color: 'white',
              maxWidth: '1140px',
              paddingLeft: '15px',
              paddingRight: '15px',
              margin: '0 auto',
              width: '100%',
            }}
          >
            <div className="row">
              <div className="col-12 col-lg-5">
                <div className="title" style={{ marginTop: 70 }}>
                  <h1 className="title-heading">Certifications</h1>
                  <p className="title-desc">Home / Our Certifications</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* Certificates Section */}
      <section
        className="awards awards-1 py-5"
        id="awards"
        style={{ backgroundColor: '#f8f9fa' }}
      >
        <div className="container">
          <div className="row g-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="award shadow-sm rounded overflow-hidden d-flex flex-column"
                  style={{
                    height: '420px', // uniform card height
                    cursor: 'pointer',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 16px 24px rgba(0,0,0,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
                  }}
                >
                  {/* Image container */}
                  <div
                    className="award-img flex-grow-1 d-flex align-items-center justify-content-center"
                    style={{ overflow: 'hidden', backgroundColor: '#fff' }}
                  >
                    <img
                      src={`${IMG_BASE_URL}${cert.filename}`}
                      alt={cert.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        transition: 'transform 0.5s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div
                    className="award-content text-center py-3"
                    style={{
                      height: '80px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#fff',
                    }}
                  >
                    <h5 className="award-title fw-semibold">{cert.title}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Certifications;
