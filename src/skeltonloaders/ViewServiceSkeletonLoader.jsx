import React from 'react';

function ServiceSkeleton() {
  return (
    <>
      {/* Skeleton for Breadcrumb / Page Title Section */}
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
            backgroundColor: '#ccc',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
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
                  <div
                    style={{
                      height: '32px',
                      width: '200px',
                      backgroundColor: '#999',
                      borderRadius: '4px',
                      marginBottom: '10px',
                    }}
                  ></div>
                  <div
                    style={{
                      height: '16px',
                      width: '150px',
                      backgroundColor: '#999',
                      borderRadius: '4px',
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skeleton for Main Service Detail Section */}
      <section className="blog blog-single" id="blog" style={{ paddingTop: '30px' }}>
        <div className="container">
          <div className="row">
            {/* Left column (content) */}
            <div className="col-sm-12 col-md-12 col-lg-8">
              <div className="blog-entry">
                <div className="entry-img">
                  <div
                    style={{
                      width: '100%',
                      height: '400px',
                      backgroundColor: '#e0e0e0',
                      borderRadius: '6px',
                    }}
                  ></div>
                </div>
                <div className="entry-content">
                  <div className="entry-title">
                    <div
                      style={{
                        height: '28px',
                        width: '70%',
                        backgroundColor: '#ccc',
                        marginTop: '20px',
                        borderRadius: '4px',
                      }}
                    ></div>
                  </div>
                  <div className="entry-bio">
                    <div
                      style={{
                        height: '14px',
                        width: '100%',
                        backgroundColor: '#ddd',
                        marginBottom: '10px',
                        borderRadius: '4px',
                      }}
                    ></div>
                    <div
                      style={{
                        height: '14px',
                        width: '90%',
                        backgroundColor: '#ddd',
                        marginBottom: '10px',
                        borderRadius: '4px',
                      }}
                    ></div>
                    <div
                      style={{
                        height: '14px',
                        width: '80%',
                        backgroundColor: '#ddd',
                        borderRadius: '4px',
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-12 col-lg-4">
              <div className="sidebar sidebar-blog">
                <div className="widget widget-categories">
                  <div className="widget-title">
                    <h5>Categories</h5>
                  </div>
                  <div className="widget-content">
                    <ul className="list-unstyled">
                      {[...Array(6)].map((_, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                          <div
                            style={{
                              width: '70%',
                              height: '12px',
                              backgroundColor: '#ccc',
                              borderRadius: '4px',
                              marginRight: '10px',
                            }}
                          ></div>
                          <span
                            style={{
                              width: '12px',
                              height: '12px',
                              backgroundColor: '#bbb',
                              borderRadius: '50%',
                            }}
                          ></span>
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

export default ServiceSkeleton;
