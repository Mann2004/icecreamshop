import React from 'react'
import { NavLink,Link } from "react-router";
import { useState } from "react";

function Navbar2() {
    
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
                                            <NavLink to="/" className="nav-link active">Home</NavLink>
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
  )
}

export default Navbar2