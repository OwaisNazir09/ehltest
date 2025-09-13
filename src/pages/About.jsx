import React from 'react';

function About() {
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
              <div className="col-12 col-lg-5">
                <div className="title" style={{ marginTop: 70 }}>
                  <h1 className="title-heading">About Us</h1>
                  <p className="title-desc">Home / About Us</p>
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
                      style={{ width: '100%', height: '600px', objectFit: 'cover' }}
                    />
                  </div>
                </div>
                <div>
                  <div className="counter">
                    <div className="counter-icon">
                      <i className="flaticon-033-plug"></i>
                    </div>
                    <div className="counter-num">
                      <span className="counting" data-counterup-nums="11">
                        11
                      </span>
                      <p>+</p>
                    </div>
                    <div className="counter-name">
                      <h6>Years Of Experience</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-7 order-1 order-md-2" id="vision">
              <div className="heading heading-1">
                <p className="heading-subtitle heading-subtitle-bg">About Us</p>
                <h2 className="heading-title">Energy Homeland!</h2>
              </div>
              <div className="about-block">
                <div className="row">
                  <div className="col-12 col-lg-12">
                    <div className="block-left">
                      <p className="justify">
                        Energy Homeland has been a trusted provider of Testing and Commissioning services in the 
                        Saudi market since 2012, delivering high-quality solutions tailored to every stage of your 
                        project. We are pleased to present the attached prequalification documents for your review 
                        and consideration.
                      </p>
                      <p className="justify">
                        Energy Homeland is ISO 9001, 14001, and 45001 certified, demonstrating our commitment to 
                        quality management, environmental responsibility, and occupational health and safety. 
                        Additionally, we are a corporate member of the Commissioning Specialists Association UK 
                        and hold local Civil Defence (Salamah) approval, ensuring compliance with industry standards 
                        and regulatory requirements.
                      </p>
                      <p className="justify">Our enclosed documents highlight our expertise, past performance, 
                        certifications, and financial standing, showcasing our ability to provide quality-driven, 
                        efficient, and industry-compliant solutions. We take pride in collaborating with esteemed 
                        organizations like yours, contributing to the success of your projects through our dedicated 
                        team and commitment to excellence. </p>
                      <p className="justify">We invite you to consider Energy Homeland as a trusted partner and 
                        include us in your vendor list. Should you require any further information or clarification, 
                        please feel free to reach out. We look forward to the opportunity to work with your organization 
                        and exceed your expectations. </p>
                      {/* <p className="paragraph">Our Vision</p>
                      <p className="justify">
                        To be the foremost client-centric MEP contracting and
                        services provider in Saudi Arabia, recognized for our
                        relentless pursuit of excellence, innovation, and
                        unparalleled customer satisfaction.
                      </p> */}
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

export default About;
