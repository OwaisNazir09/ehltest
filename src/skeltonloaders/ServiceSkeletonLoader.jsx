// components/ServiceSkeleton.jsx
import React from 'react';

const ServiceSkeleton = () => {
  return (
    <section className="blog blog-1 blog-grid" id="blog-1">
  <div className="container">
    <div className="row">
      {[...Array(6)].map((_, index) => (
        <div className="col-12 col-lg-4" key={index}>
          <div className="blog-entry" data-hover="">
            <div className="entry-content">
              <div className="entry-img-wrap">
                <div className="entry-img">
                  <div className="skeleton ht-250 w-100" />
                </div>
                <div className="entry-category">
                  <div className="skeleton w-50 h-20" />
                </div>
              </div>
              <div className="entry-title">
                <h4>
                  <div className="skeleton w-75 h-20" />
                </h4>
              </div>
              <div className="entry-bio trim-3">
                <div className="skeleton w-100 h-15 mb-2" />
                <div className="skeleton w-100 h-15 mb-2" />
                <div className="skeleton w-80 h-15" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

  );
};

export default ServiceSkeleton;

