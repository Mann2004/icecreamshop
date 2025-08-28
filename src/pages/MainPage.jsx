import { Link, NavLink } from "react-router";
import Footer from "../component/Footer";
import Header from "../component/Header";
import { useState } from "react";

function MainPage() {
    const handleShopClick = (e) => {
        e.preventDefault();
        alert("Please log in first ........");
    };

    const handleDiscoverClick = (e) => {
        e.preventDefault();
        alert("Please log in first ........");
    };
    const [dropdownOpen, setDropdownOpen] = useState(false);
    
      // Toggle dropdown function
      const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
      };

    return (
        <>
            <Header />
            {/* Navigation Bar */}
            <div className="nav-area">
                <div className="navbar-area">
                    <div className="main-nav">
                        <nav className="navbar navbar-expand-md">
                            <div className="container">
                                <NavLink to="/" className="navbar-brand">
                                    <img 
                                        src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/logo.png" 
                                        alt="Logo" 
                                    />
                                </NavLink>
                                <div className="collapse navbar-collapse mean-menu">
                                    <ul className="navbar-nav m-auto">
                                        <li className="nav-item">
                                            <NavLink to="#" className="nav-link active">Home</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink to="/about" className="nav-link">About Us</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#" className="nav-link" onClick={handleShopClick}>Shop</a>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink to="/contact" className="nav-link">Contact Us</NavLink>
                                        </li>
                                    </ul>
                                    <div className="nav-others-option">
                                        <div className="btn-group">
                                            <button 
                                                type="button" 
                                                className="btn btn-danger dropdown-toggle" 
                                                onClick={toggleDropdown}
                                            >
                                                Login
                                            </button>
                                            {dropdownOpen && (
                                                <div className="dropdown-menu show">
                                                  <Link to="/login">   <button className="dropdown-item" >User Login</button> </Link>
                                                  <Link to="/adminlogin"><button className="dropdown-item" >Admin Login</button> </Link>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section className="hero-slider-area">
                <div className="slider-item slider-item-bg-2">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 col-md-12">
                                <div className="slider-text two">
                                    <span className="top-title">Welcome To Our Ice Cream Shop</span>
                                    <h1>Exceptional Ice Cream With Multiple Flavors</h1>
                                    <p>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil architecto laborum eaque! Deserunt maxime, minus quas molestiae reiciendis. Nihil architecto laborum eaque, Deserunt maxime minus quas
                                        
                                    </p>
                                    <div className="slider-btn">
                                        <a 
                                            className="default-btn" 
                                            href="booking.html" 
                                            onClick={handleDiscoverClick}
                                        >
                                            Discover More
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <div className="banner-wrapper-image">
                                    <img src="/ice/assets/images/slider-1.png" alt="Ice Cream" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ice Cream Flavors */}
            <section className="product-flavor-area ptb-70 bg-color">
                <div className="container">
                    <div className="section-title">
                        <h2>Top Flavors of Our Ice Cream</h2>
                        <p>Discover our delicious range of flavors!</p>
                    </div>
                    <div className="row">
                        {["Chocolate", "Vanilla", "Mango", "Ambrosia", "Banana", "Butter", "Coffee", "Desert"].map((flavor, index) => (
                            <div key={index} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                <div className="single-products-box">
                                    <div className="image">
                                        <a href="#" onClick={handleShopClick} className="d-block">
                                            <img 
                                                src={`../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/flavor-${index + 1}.jpg`} 
                                                alt={flavor} 
                                            />
                                        </a>
                                    </div>
                                    <div className="product-name">
                                        <h3><a href="#" onClick={handleShopClick}>{flavor}</a></h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Video Section */}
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

            {/* Subscribe Section */}
            <section className="subscribe-area">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <h2>Subscribe Now</h2>
                            <p>Stay updated with our latest products!</p>
                        </div>
                        <div className="col-lg-6">
                            <form className="newsletter-form">
                                <input 
                                    type="email" 
                                    className="form-control" 
                                    placeholder="Enter Your Email" 
                                    required 
                                    autoComplete="off" 
                                />
                                <button className="default-btn" type="submit">Subscribe</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}

export default MainPage;
