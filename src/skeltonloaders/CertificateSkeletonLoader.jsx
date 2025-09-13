import React from 'react';

function CertificateSkeletonLoader({ placeholders = Array(6).fill(0) }) {
  return (
    <section className="projects projects-standard projects-standard-1" id="projects-standard-1">
      <div className="container">
        <div className="row" id="projects-all">
          {placeholders.map((_, index) => (
            <div
              key={index}
              className="col-12 col-md-6 col-lg-3 project-item filter-finance filter-supply"
            >
              <div className="project-panel" data-hover="">
                <div className="project-panel-holder">
                  <div
                    className="project-img"
                    style={{
                      position: 'relative',
                      height: 300,
                      backgroundColor: '#e0e0e0',
                      borderRadius: 4,
                    }}
                  >
                    {/* Gray box simulating image */}
                  </div>

                  <div className="project-content" style={{ padding: '15px' }}>
                    <div className="project-title" style={{ marginBottom: 10 }}>
                      <div
                        style={{
                          height: 20,
                          width: '70%',
                          backgroundColor: '#e0e0e0',
                          borderRadius: 4,
                          marginBottom: 10,
                        }}
                      />
                    </div>

                    <div className="project-cat" style={{ display: 'flex', gap: 10 }}>
                      <div
                        style={{
                          height: 15,
                          width: '40%',
                          backgroundColor: '#e0e0e0',
                          borderRadius: 4,
                        }}
                      />
                      <div
                        style={{
                          height: 15,
                          width: '40%',
                          backgroundColor: '#e0e0e0',
                          borderRadius: 4,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CertificateSkeletonLoader;
