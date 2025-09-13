import React from 'react';

function WhoWeAre() {
  return (
    <>
      {/* Breadcrumb / Page Title Section */}
      <section
        className="page-title page-title-1"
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
              <div className="col-12 col-lg-12">
                <div className="title" style={{ marginTop: 70 }}>
                  <h1 className="title-heading">Who We Are</h1>
                  <p className="title-desc">Home / Who We Are</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about about-1" id="about-1">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-5 order-2 order-md-1">
              <div className="about-img">
                <div className="about-img-holder bg-overlay">
                  <div className="bg-section">
                    <img
                      src="assets/images/about/fls2.jpg"
                      alt="about Image"  
                      style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-7 order-1 order-md-2" id="vision">
              <div className="heading heading-1">
                <p className="heading-subtitle heading-subtitle-bg">Who We Are</p>
                <h2 className="heading-title">How Energy Homeland Started!</h2>
              </div>
              <div className="about-block">
                <div className="row">
                  <div className="col-12 col-lg-12">
                    <div className="block-left">
                      <p className="justify">
                        Established in 2012, Energy Homeland is ISO 9001:2015, ISO 14001, and ISO 45001 certified, 
                        demonstrating our commitment to quality, environmental responsibility, and occupational health 
                        and safety. We specialize in the safety, reliability, and performance of MEP systems, offering 
                        expert electrical and mechanical testing for MV switchgears, RMUs, transformers, generators, 
                        switchboards, bus-bars, cables, fans, air conditioning systems, pumps, fire alarms, and other 
                        critical components. Our Facility Management services ensure top-tier maintenance of all systems. 
                        Energy Homeland is also a corporate member of the Commissioning Specialists Association (UK) and 
                        Civil Defence (Salamah), further reinforcing our adherence to international and regional safety 
                        standards. We are committed to excellence in every project we undertake.  </p>
                    </div>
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

export default WhoWeAre;
