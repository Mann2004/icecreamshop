import Footer from "../component/Footer"
import Header from "../component/Header"
import Navbar from "../component/Navbar"
import Pagetitle from "../component/Pagetitle"
import Subscribe from "../component/Subscribe"

function About1() {
  return (
    <>
      <div>

        <Header />
        < Navbar />
        <Pagetitle title="About" />

        <section className="about-us-area ptb-70">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="about-img">
                  <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/about-img.jpg" alt="Image" />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="about-content">
                  <h2>Few Words <span>About Us</span></h2>
                  <p>Welcome to Our Ice Cream Shop , where every scoop is crafted with love and passion! We believe in serving happiness through our rich, creamy, and flavorful ice creams made from the finest ingredients. Whether you're craving a classic favorite or an exciting new flavor, we have something for everyone.</p>

                  <p>Our journey started with a simple dream—to create the perfect blend of taste, texture, and joy. We take pride in using high-quality ingredients, ensuring every bite is a delightful experience. From fresh fruit sorbets to indulgent chocolate treats, our menu is designed to satisfy every sweet tooth. Visit us today and enjoy the magic of ice cream like never before!</p>

                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END ABOUT US AREA */}
        {/* START ABOUT OFFER AREA */}
        <section className="about-offer-area pb-70">
          <div className="container">
            <div className="about-section-title">
              <h2>What <span>Services</span> We Offer</h2>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6">
                <div className="single-services-box">
                  <span>1</span>
                  <h3>Dine In</h3>
                  <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore.</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="single-services-box">
                  <span>2</span>
                  <h3>Take Away</h3>
                  <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore.</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="single-services-box">
                  <span>3</span>
                  <h3>Home Delivery</h3>
                  <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END ABOUT OFFER AREA */}
        {/* START ABOUT VIDEO AREA */}
        <section className="about-video-area ptb-100">
          <div className="container">
            <div className="video-section-title">
              <h2>See How We <span>Serve</span> Our Clients</h2>
            </div>
            <div className="row">
              <div className="about-video-button">
                <a href="https://www.youtube.com/watch?v=FZuIch-Eq1s" className="popup-youtube about-video-btn">
                  <i className="bx bx-play" />
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* END ABOUT VIDEO AREA */}
        {/* START TESTIMONIAL SLIDER AREA */}
        <div className="container-fluid testimonial py-5 bg-light">
          <div className="container py-5">
            <div className="testimonial-header text-center">
              <h2 style={{ color: "#ffc107" }}>Our Testimonial</h2>
              <h1 className="display-5 mb-5 text-dark">What Our Clients Say</h1>
            </div>
            <div className="row g-4">
              {/* Testimonial Item 1 */}
              <div className="col-md-4">
                <div className="testimonial-item bg-white rounded p-4 shadow">
                  <div className="position-relative">
                    <i className="fa fa-quote-right fa-2x text-secondary position-absolute" style={{ bottom: 30, right: 0 }} />
                    <div className="mb-4 pb-4 border-bottom border-secondary">
                      <p className="mb-0">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                      </p>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="bg-secondary rounded">
                        <img src="public\ice\assets\images\client-3.jpg" className="img-fluid rounded" style={{ width: 95, height: 95 }} alt="Client" />
                      </div> &nbsp;&nbsp;
                      <div className="ms-4">
                        <h4 className="text-dark">Chef Antoine Bouchard</h4>
                        <p className="m-0 pb-3">Executive Chef </p>
                        <div className="d-flex">
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial Item 2 */}
              <div className="col-md-4">
                <div className="testimonial-item bg-white rounded p-4 shadow">
                  <div className="position-relative">
                    <i className="fa fa-quote-right fa-2x text-secondary position-absolute" style={{ bottom: 30, right: 0 }} />
                    <div className="mb-4 pb-4 border-bottom border-secondary">
                      <p className="mb-0">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                      </p>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="bg-secondary rounded">
                        <img src="public\ice\assets\images\client-2.jpg" className="img-fluid rounded" style={{ width: 95, height: 95 }} alt="Client" />
                      </div>&nbsp;&nbsp;
                      <div className="ms-4">
                        <h4 className="text-dark">Dr. Priyank Sharma</h4>
                        <p className="m-0 pb-3">Nutrition Specialist & Dietician</p>
                        <div className="d-flex">
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial Item 3 */}
              <div className="col-md-4">
                <div className="testimonial-item bg-white rounded p-4 shadow">
                  <div className="position-relative">
                    <i className="fa fa-quote-right fa-2x text-secondary position-absolute" style={{ bottom: 30, right: 0 }} />
                    <div className="mb-4 pb-4 border-bottom border-secondary">
                      <p className="mb-0">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                      </p>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="bg-secondary rounded">
                        <img src="public\ice\assets\images\client-1.jpg" className="img-fluid rounded" style={{ width: 95, height: 95 }} alt="Client" />
                      </div>&nbsp;&nbsp;
                      <div className="ms-4">
                        <h4 className="text-dark">Marcus Johnson</h4>
                        <p className="m-0 pb-3">Food Critic - New York Times</p>
                        <div className="d-flex">
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                          <i className="fas fa-star text-danger" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* END TESTIMONIAL SLIDER AREA */}
        {/* START SUBSCRIBE AREA */}
        <Subscribe />
        <Footer />
        <div className="go-top">
          <i className="bx bx-chevrons-up" />
        </div>
        {/* END GO TOP AREA */}
      </div>


    </>
  )
}
export default About1