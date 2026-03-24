import React from 'react'

const Mycarousel = () => {
  return (
    
    <div>
    <section className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        {/* Carousel starts here */}
        <div
          className="carousel slide"
          id="mycarousel"
          data-bs-ride="carousel"
        >
          {/* Image wrapper */}
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="carousel/carousel1.jpg"
                alt="Slide 1"
                className="d-block w-100"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>

            <div className="carousel-item">
              <img
                src="carousel/carousel2.jpg"
                alt="Slide 2"
                className="d-block w-100"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>

            <div className="carousel-item">
              <img
                src="carousel/carousel3.jpg"
                alt="Slide 3"
                className="d-block w-100"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>

            <div className="carousel-item">
              <img
                src="carousel/carousel4.jpg"
                alt="Slide 4"
                className="d-block w-100"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>

            <div className="carousel-item">
              <img
                src="carousel/carousel5.jpg"
                alt="Slide 5"
                className="d-block w-100"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>
          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#mycarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon bg-danger"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#mycarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon bg-danger"></span>
          </button>
        </div>
      </div>
    </section>
  </div>
  )
}

export default Mycarousel