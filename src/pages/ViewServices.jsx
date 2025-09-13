import React from 'react';
import { useParams,Link } from 'react-router-dom';
import {
  useGetServicesQuery,
  useGetServicesDetailQuery
} from '../services/api';
import ViewServiceSkeletonLoader from '../skeltonloaders/ViewServiceSkeletonLoader';

const IMG_BASE_URL = import.meta.env.VITE_IMGURL;

function ViewServiceDetail() {
  const { id } = useParams();
 // ✅ Alias the result from the first query (list of services)
  const {
    data: allServices,
    isLoading: isLoadingAll,
    error: errorAll,
  } = useGetServicesQuery();

  // ✅ Alias the result from the second query (detail of selected service)
  const {
    data: serviceDetail,
    isLoading: isLoadingDetail,
    error: errorDetail,
  } = useGetServicesDetailQuery(id);

  // ✅ Handle loading and error states
  if (isLoadingAll || isLoadingDetail) return <ViewServiceSkeletonLoader />;
  if (errorAll || errorDetail) return <p>Error loading data.</p>;

  const service = serviceDetail?.service;
  if (!service) return <p>Service not found.</p>;

  return (
    <>
      {/* Breadcrumb / Page Title Section */}
      <section
        className="page-title page-titlse-1"
        id="page-title"
        style={{ width: '100%', position: 'relative' }}
        aria-label="Page Title and Breadcrumb">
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
            src="/assets/images/about/fitout-works.jpg"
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
              <div className="col-12 col-lg-12">
                <div className="title" style={{ marginTop: 70 }}>
                  <h1 className="title-heading">{service.name}</h1>
                  <p className="title-desc">Home / View Services / {service.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Service Detail Section */}
      <section className="blog blog-single" id="blog" style={{paddingTop:'30px'}}>
        <div className="container">
          <div className="row">
            {/* Service Content */}
            <div className="col-sm-12 col-md-12 col-lg-8">
              <div className="blog-entry">
                <div className="entry-img">
                  <img
                    src={`${IMG_BASE_URL}${service.filename}`}
                    alt={service.name}
                    className="ht-400"
                  />
                </div>
                <div className="entry-content">
                  <div className="entry-title">
                    <h4>{service.name}</h4>
                  </div>
                  <div className="entry-bio">
                        <div className="heading-desc"
                        dangerouslySetInnerHTML={{ __html: service?.description }}>  
                        </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar (Optional) */}
            <div className="col-12 col-lg-4">
              <div className="sidebar sidebar-blog">
                <div className="widget widget-categories">
                  <div className="widget-title">
                    <h5>Other Services</h5>
                  </div>
                  <div className="widget-content">
                    <ul className="list-unstyled">
                      {allServices?.services?.map((srv) => (
                     <li key={srv.id}>
                    <Link  
                      className="link"
                      to={`/view-services/${srv.id}`} // use srv.id, not service.id
                    >
                      {srv.name}
                    </Link>
                    <span><i className="fa fa-arrow-right"></i></span>
                  </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ViewServiceDetail;
