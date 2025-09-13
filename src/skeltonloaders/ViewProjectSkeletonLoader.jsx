import React from 'react';

function ViewProjectSkeleton() {
  return (
    <>
    
      {/* Skeleton for Main Service Detail Section */}
<section className="project-single pt-5" id="project-single">
  <div className="project-intro">
    <div className="container">
      <div className="row">
        <div className="project-img">
          <div
            className="skeleton"
            style={{
              width: '100%',
              maxHeight: '500px',
              height: '500px',
              borderRadius: '8px'
            }}
          ></div>
          <div className="project-panel">
            <div className="project-panel-holder">
              <div className="project-content">
                <div className="project-cat">
                  <div className="skeleton" style={{ width: '120px', height: '20px' }}></div>
                </div>
                <div className="project-title">
                  <div className="skeleton" style={{ width: '250px', height: '30px' }}></div>
                </div>
                <div className="project-desc">
                  <div className="skeleton" style={{ width: '180px', height: '20px' }}></div>
                </div>
                <div className="project-more">
                  <div className="skeleton" style={{ width: '140px', height: '40px', borderRadius: '4px' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Overview Skeleton */}
  <div className="project-overview project-overview-1">
    <div className="container">
      <div className="heading heading-20">
        <div className="row">
          <div className="col-12 col-lg-12">
            <div className="skeleton" style={{ width: '150px', height: '20px', marginBottom: '10px' }}></div>
            <div className="skeleton" style={{ width: '300px', height: '30px' }}></div>
          </div>
        </div>
        <div className="row mt-3">
          <div className="col-12 col-lg-12">
            <div className="skeleton" style={{ width: '100%', height: '150px' }}></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  );
}

export default ViewProjectSkeleton;
