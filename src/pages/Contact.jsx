import React from 'react';

function Contact() {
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
          }}>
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
                  <h1 className="title-heading">Contact Us</h1>
                  <p className="title-desc">Home / Contact Us</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact  Section */}
      <section
  className="testimonial testimonial-5 bg-overlay bg-overlay-white2 p-0 bg-section"

>
  <div className="container">
    <div className="contact-panel contact-panel-2" >
  <div className="row">
    <div className="col-12 col-lg-5 img-card-holder">
      <div
        className="img-card img-card-2 bg-overlay  bg-section"
     style={{
                  backgroundColor: '#0062cbff',
                  color: 'white',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  cursor: 'pointer',
                }}
      >
        <div className="card-content">
          <div className="content-top">
            <p>Energy Homeland</p>
            <a href="javascript:void(0);">
              <i className="energia-arrow-right"></i>Contact Information
            </a>
          </div>
          <div className="content-bottom">
            <ul className="list-unstyled contact-infos">
              <li className="contact-info">
                <i className="energia-location-Icon"></i>
                <p>
                  Location:
                  <a href="javascript:void(0)">
                     Energy Homeland Riyadh,
                    Kingdom of Saudi Arabia – 12872
                  </a>
                </p>
              </li>
              <li className="contact-info">
                <i className="energia-phone-Icon"></i>
                <p>
                  Phone:
                  <a href="javascript:void(0);">
                    +966 565143084 / +966 598559254
                  </a>
                </p>
              </li>
              <li className="contact-info">
                <i className="energia-email--icon"></i>
                <p>
                  Email:
                  <a href="mailto:info@ehlengineering.com">
                    info@ehlengineering.com
                  </a>
                </p>
              </li>
            </ul>
            <a className="btn btn--white" href="/about">
              About us <i className="energia-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="col-12 col-lg-7">
      <div className="contact-card">
        <div className="contact-body">
          <h5 className="card-heading">Get In Touch</h5>
          <form action="/contact" method="POST" id="contactsub">
            <div className="row">
              <div className="col-12 col-md-6">
                <p className="err" id="namemessage"></p>
                <input
                  className="form-control"
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Name"
                />
              </div>
              <div className="col-12 col-md-6">
                <p className="err" id="phonemessage"></p>
                <input
                  className="form-control"
                  type="number"
                  id="contact-phone"
                  name="phone"
                  placeholder="Phone"
                />
              </div>
              <div className="col-12 col-md-12">
                <p className="err" id="emailmessage"></p>
                <input
                  className="form-control"
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Email"
                />
              </div>
              <div className="col-12">
                <p className="err" id="message"></p>
                <textarea
                  className="form-control"
                  id="contact-message"
                  placeholder="Additional information only in 100 words"
                  name="message"
                  cols="30"
                  rows="10"
                  maxLength="100"
                ></textarea>
              </div>
              <div className="col-12">
                <button className="btn btn--secondary" type="submit">
                  submit request <i className="energia-arrow-right"></i>
                </button>
              </div>
              <div className="col-12">
                <div className="contact-result"></div>
              </div>
            </div>
          </form>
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

export default Contact;
