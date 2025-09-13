import React from 'react';
import { useGetServicesQuery } from '../services/api';
import ServiceSkeleton from '../skeltonloaders/ServiceSkeletonLoader';
import { Link } from 'react-router-dom';

const IMG_BASE_URL = import.meta.env.VITE_IMGURL;

function Services() {
    const { data, isLoading, error } = useGetServicesQuery();
    console.log(data)
      if (isLoading) return <ServiceSkeleton/>;
  if (error) return <p>Error loading services.</p>;
  return (
    <>
    {/* Breadcrumb / Page Title Section */}
      <section
        className="page-title page-titlse-1"
        id="page-title"
        style={{ width: '100%', position: 'relative' }}
        aria-label="Page Title and Breadcrumb"
      >
        {/* Background Image with Overlay */}
        <div
          className="page-title-wrap"
          style={{
            position: 'relative',
            width: '100%',
            height: '250px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#000', // fallback color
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
          {/* Black Transparent Overlay */}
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

          {/* Text Container */}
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
                  <h1 className="title-heading">Our Services</h1>
                  <p className="title-desc">Home / Our Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog blog-1 blog-grid" id="blog-1">
      <div className="container">
        <div className="row">
          {data?.services?.map((service, index) => (
            <div className="col-12 col-lg-4" key={service.id || index}>
              <div className="blog-entry" data-hover="">
                <div className="entry-content">
                  <div className="entry-img-wrap">
                    <div className="entry-img">
                      <Link to={`/view-services/${service.id}`}>
                        <img
                          className="ht-250"
                          src={IMG_BASE_URL+service.filename}
                          alt={service.name}
                        />
                      </Link>
                    </div>
                    <div className="entry-category">
                      <Link to={`/view-services/${service.id}`}>Energy Homeland</Link>
                    </div>
                  </div>
                  <div className="entry-title">
                    <h4>
                      <Link to={`/view-services/${service.id}`}>{service.name}</Link>
                    </h4>
                  </div>
                  <div className="entry-bio trim-3">
                    <p> {service.description}. </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {data?.services?.length === 0 && (
            <div className="col-12">
              <p>No services available.</p>
            </div>
          )}
        </div>
      </div>
    </section>
    </>
  );
}

export default Services;
