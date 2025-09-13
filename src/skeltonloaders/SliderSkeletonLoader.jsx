import React from 'react';

const SliderSkeletonLoader = () => {
  return (
    <section
      className="position-relative overflow-hidden bg-white vh-100 d-flex flex-column"
      aria-label="Loading slider content"
    >
      {/* Background Placeholder */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      >
        <div className="w-100 h-100 bg-skeleton"></div>
      </div>

      {/* Content Container */}
      <div className="position-relative container my-auto" style={{ zIndex: 10 }}>
        <div className="row align-items-center">
          {/* Left Content Skeleton */}
          <article className="col-lg-7 mb-5 mb-lg-0">
            <div className="hero-content">
              {/* Badge */}
              <div
                className="d-inline-flex align-items-center gap-2 py-2 px-3 bg-skeleton rounded-pill mb-4"
                style={{ width: '160px', height: '32px' }}
              >
                <span
                  className="bg-skeleton rounded-circle"
                  style={{ width: '12px', height: '12px', marginRight: '8px' }}
                />
                <span style={{ width: '100px', height: '14px', backgroundColor: 'transparent' }} />
              </div>

              {/* Title */}
              <div
                className="bg-skeleton rounded"
                style={{ width: '80%', height: '56px', marginBottom: '24px' }}
              ></div>

              {/* Description */}
              <div
                className="bg-skeleton rounded"
                style={{ width: '90%', height: '18px', marginBottom: '12px' }}
              ></div>
              <div
                className="bg-skeleton rounded"
                style={{ width: '95%', height: '18px', marginBottom: '12px' }}
              ></div>
              <div
                className="bg-skeleton rounded"
                style={{ width: '60%', height: '18px', marginBottom: '24px' }}
              ></div>

              {/* Buttons */}
              <div className="d-flex flex-column flex-sm-row gap-3">
                <div
                  className="bg-skeleton rounded"
                  style={{ width: '140px', height: '45px' }}
                ></div>
                <div
                  className="bg-skeleton rounded"
                  style={{ width: '140px', height: '45px' }}
                ></div>
              </div>
            </div>
          </article>

          {/* Right Panel Skeleton */}
          <aside className="col-lg-5 d-none d-lg-flex justify-content-end">
            <div
              className="hero-panel card border-0 shadow-lg bg-transparent p-4"
              style={{ width: '100%', maxWidth: '350px' }}
            >
              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="bg-skeleton rounded-circle"
                  style={{ width: '40px', height: '40px' }}
                ></div>
                <div
                  className="bg-skeleton rounded"
                  style={{ width: '60%', height: '24px' }}
                ></div>
              </div>
              <div
                className="bg-skeleton rounded"
                style={{ width: '100%', height: '60px', marginBottom: '20px' }}
              ></div>
              <div
                className="bg-skeleton rounded"
                style={{ width: '100px', height: '30px' }}
              ></div>
            </div>
          </aside>
        </div>
      </div>

      {/* Skeleton Animation Styles */}
      <style jsx>{`
        .bg-skeleton {
          background: linear-gradient(
            90deg,
            #e0e0e0 25%,
            #f5f5f5 50%,
            #e0e0e0 75%
          );
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite linear;
        }
        @keyframes skeleton-loading {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
        .rounded {
          border-radius: 0.375rem;
        }
        .rounded-pill {
          border-radius: 50rem;
        }
        .rounded-circle {
          border-radius: 50%;
        }
      `}</style>
    </section>
  );
};

export default SliderSkeletonLoader;
