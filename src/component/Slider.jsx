 import silder from "../../src/assets/silder.png"
function Slider(){
    return (
        <>
                 <section className="hero-slider-area">
                <div className="hero-slider-wrap owl-carousel owl-theme owl-loaded owl-drag">
                    <div className="owl-stage-outer owl-height" style={{ height: '530.3px' }}>
                        <div className="owl-stage" style={{ transform: 'translate3d(-3062px, 0px, 0px)', transition: '0.8s', width: 6125 }}>
                            <div className="owl-item cloned" style={{ width: '1020.8px' }}></div><div className="owl-item cloned" style={{ width: '1020.8px' }}><div className="slider-item slider-item-bg-2">

                            </div></div><div className="owl-item" style={{ width: '1020.8px' }}>
                                <div className="slider-item slider-item-bg-1">

                                </div></div>
                            <div className="owl-item active" style={{ width: '1600.8px' }}><div className="slider-item slider-item-bg-2">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-lg-6 col-md-12">
                                            <div className="slider-text two">
                                                <span className="top-title">Welcome To Our Ice Cream Shop</span>
                                                <h1>Exceptional Ice Cream With Multiple Flavors</h1>
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil architecto laborum eaque! Deserunt maxime, minus quas molestiae reiciendis. Nihil architecto laborum eaque, Deserunt maxime minus quas.</p>
                                                {/* <div className="slider-btn">
                                                    <a className="default-btn" href="booking.html">
                                                        Book Now
                                                    </a>
                                                </div> */}
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-12">
                                            <div className="banner-wrapper-image wow fadeInUp" data-wow-delay=".9s" style={{ visibility: 'visible', animationDelay: '0.9s', animationName: 'fadeInUp' }}>
                                                <img src={silder} alt="image" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div></div></div></div></div>
            </section>

        </>
    )
}

export default Slider