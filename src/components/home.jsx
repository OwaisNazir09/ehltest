import React from 'react';

// Imported image (adjust path based on your project structure)
import img13 from '/assets/images/about/fls2.jpg';

const AboutSection = () => {
  return (
    <>
    <div class="icon-bar">
    <a href="#" class="whatsapp" aria-label="whatsapp"> <i class="fab fa-whatsapp"></i></a>
    <a href="#" class="phone" aria-label="phone"> <i class="fa fa-phone-alt"></i></a>
    {/* <a href="https://wa.me/+7006832119" class="whatsapp" aria-label="whatsapp"> <i class="fab fa-whatsapp"></i></a>
    <a href="tel:7006832119" class="phone" aria-label="phone"> <i class="wastey-icon-4"></i></a> */}
    <a href="" class="facebook" aria-label="linkedin"> <i class="fab fa-linkedin"></i></a>
</div>
    <section className="about about-1" id="about-1">
      <div className="container">
        <div className="row">
          {/* Left Image with Experience Counter */}
          <div className="col-12 col-lg-5 order-2 order-md-1">
            <div className="about-img">
              <div className="about-img-holder bg-overlay">
                <div className="bg-section">
                  <img src={img13} alt="About EHL" style={{height:500, width:'100%', objectFit:'cover'}} />
                </div>
              </div>
              <div className="counter">
                <div className="counter-icon">
                  <i className="flaticon-033-plug"></i>
                </div>
                <div className="counter-num">
                  <span className="counting" data-counterup-nums="11">11</span>
                  <p>+</p>
                </div>
                <div className="counter-name">
                  <h6>Years Of Experience</h6>
                </div>
              </div>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="col-12 col-lg-7 order-1 order-md-2" id="vision">
            <div className="heading heading-1">
              <p className="heading-subtitle heading-subtitle-bg">About Us</p>
              <h2 className="heading-title">Energy Homeland!</h2>
            </div>

            <div className="about-block">
              <div className="row">
                <div className="col-12">
                  <div className="block-left">
                    <p className="justify">
                      Established in 2012, Energy Homeland has rapidly emerged as a premier provider of integrated
                      MEP (Mechanical, Electrical, Plumbing) contracting, Testing & Commissioning,
                      Fit-Out Works, Verification and Validation, Fire and Life Safety Services, and
                      Close Out Documentation solutions across Saudi Arabia.
                    </p>

                    <p className="justify">
                      Energy Homeland is dedicated to delivering innovative, sustainable, and high-quality solutions
                      that exceed client expectations, while upholding the highest standards of safety
                      and integrity.
                    </p>

                    <h5 className="">Our Vision</h5>
                    <p className="justify">
                      To be the foremost client-centric MEP contracting and services provider
                      in Saudi Arabia, recognized for our relentless pursuit of excellence, innovation,
                      and unparalleled customer satisfaction.
                    </p>

                    {/* Optional Read More button */}
                    {/* <a className="btn btn--secondary" href="#"> Read More <i className="energia-arrow-right"></i> </a> */}
                  </div>
                </div>

                {/* Optional Additional Right Content */}
                {/*
                <div className="col-12 col-lg-5">
                  <div className="block-right">
                    <div className="prief-set">
                      <h4>Our Vision</h4>
                      <p>
                        To be the foremost client-centric MEP contracting and services provider
                        in Saudi Arabia, recognized for our relentless pursuit of excellence, innovation,
                        and unparalleled customer satisfaction.
                      </p>
                      <ul className="list-unstyled advantages-list">
                        <li>Reliability and performance</li>
                        <li>Just-in-time manufacturing</li>
                        <li>Solar material financing</li>
                      </ul>
                    </div>
                  </div>
                </div>
                */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default AboutSection;
