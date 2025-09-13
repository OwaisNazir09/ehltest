import React from 'react';
import { useGetProjectsQuery } from '../services/api';
import ProjectSkeletonLoader from '../skeltonloaders/ProjectSkeletonLoader';
import { Link } from 'react-router-dom';

const IMG_BASE_URL = import.meta.env.VITE_IMGURL;

function Projects() {
  const { data, isLoading, error } = useGetProjectsQuery();

  if (isLoading) return <ProjectSkeletonLoader />;
  if (error) return <p>Error loading services.</p>;

  // Check if data has Events array
  const events = data?.Events || []; 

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
                  <h1 className="title-heading">Our Projects</h1>
                  <p className="title-desc">Home / Our Projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects projects-standard projects-standard-1"
        id="projects-standard-1">
        <div className="container">
          <div className="row" id="projects-all">
            {events.length === 0 && <p>No projects found.</p>}
            {events.map((event, index) => (
              <div
                key={event.id}
                className="col-12 col-md-6 col-lg-4 project-item filter-finance filter-supply">
                <div className="project-panel" data-hover="">
                  <div className="project-panel-holder">
                    <div className="project-img">
                      {/* Use React Router Link */}
                      <Link
                        className="link"
                        to={`/view-projects/${event.id}`}
                        aria-label={`View details for ${event.name}`}
                      ></Link>
                      <img
                        src={IMG_BASE_URL+event.filenames}
                        alt={event.name}
                        style={{height:'300px'}}
                      />
                    </div>

                    <div className="project-content">
                      <div className="project-title">
                        <h4>
                          <Link to={`/view-projects/${event.id}`}>{event.name}</Link>
                        </h4>
                      </div>
                      <div className="project-cat">
                        <Link to={`/view-projects/${event.id}`}>
                          {event.scope_of_work?.toLowerCase()}
                          Our Project
                        </Link>
                        <Link to={`/view-projects/${event.id}`}>
                          {event.location?.split(',')[0].toLowerCase()}
                          Energy Homeland
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* <div className="row">
            <div className="col-12 text-center">
              <button className="btn btn--primary" id="load-more">
                load more <i className="fas fa-plus"></i>
              </button>
            </div>
          </div> */}
        </div>
      </section>
    </>
  );
}

export default Projects;
