import React from 'react';

function MissionVision() {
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
                  <h1 className="title-heading">Mission & Vision</h1>
                  <p className="title-desc">Home / Mission & Vision</p>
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
                      style={{ width: '100%', height:'550px',objectFit: 'cover' }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-7 order-1 order-md-2" id="vision">
              <div className="heading heading-1">
                <p className="heading-subtitle heading-subtitle-bg">Mission & Vision</p>
                <h2 className="heading-title">Energy Homeland!</h2>
              </div>
              <div className="about-block">
                <div className="row">
                  <div className="col-12 col-lg-12">
                    <div className="block-left">
                        <p className="paragraph">Our Mission</p>
                      <p className="justify">
                        At Energy Homeland, our mission is to safeguard lives and assets by providing exceptional 
                        electrical testing & trouble shooting services. We are committed to ensuring the safety, 
                        reliability, and performance of electrical systems through rigorous testing procedures and 
                        adherence to industry standards. With integrity, expertise, and dedication, we strive to be 
                        the trusted partner of choice for all our clients, helping them achieve peace of mind and 
                        operational excellence in their electrical infrastructure. 
                      </p>
                     
                      <p className="paragraph">Our Vision</p>
                      <p className="justify">
                        To be the foremost client-centric MEP contracting and
                        services provider in Saudi Arabia, recognized for our
                        relentless pursuit of excellence, innovation, and
                        unparalleled customer satisfaction.
                      </p>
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

export default MissionVision;
