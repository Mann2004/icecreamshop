import { Link } from "react-router";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { 
  FiGrid,
  FiUsers,
  FiPlusCircle,
  FiBox,
  FiTag,
  FiTruck,
  FiHelpCircle,
  FiUser,
  FiSettings,
  FiLogOut,
  FiBarChart2 // Add this icon for Analytics
} from "react-icons/fi";

function Sidebar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="pc-sidebar">
      <div className="navbar-wrapper">
        <div className="m-header">
          <a href="../dashboard/index.html" className="b-brand text-primary">
            <img
              src="public\ice\assets\images\logo.png"
              alt="logo image"
              className="logo-lg"
              style={{marginLeft:20, marginTop:20}}
            />
          </a>
        </div> &nbsp;&nbsp;
        <div className="navbar-content">
          <ul className="pc-navbar">
            <li className="pc-item pc-hasmenu">
              <Link to="/adminhome" className="pc-link">
                <span className="pc-micon">
                  <FiGrid />
                </span>
                <span className="pc-mtext" data-i18n="Dashboard">
                  Dashboard
                </span>
                <span className="pc-arrow">
                  <i data-feather="chevron-right" />
                </span>
              </Link>
              <ul className="pc-submenu"></ul>
            </li>

            <li className="pc-item">
              <Link to="/adminuser" className="pc-link">
                <span className="pc-micon">
                  <FiUsers />
                </span>
                <span className="pc-mtext" data-i18n="Statistics">
                  View Users
                </span>
              </Link>
            </li>

            <li className="pc-item">
              <Link to="/addproduct" className="pc-link">
                <span className="pc-micon">
                  <FiPlusCircle />
                </span>
                <span className="pc-mtext" data-i18n="Statistics">
                  Add Product
                </span>
              </Link>
            </li>

            <li className="pc-item">
              <Link to="/viewproducts" className="pc-link">
                <span className="pc-micon">
                  <FiBox />
                </span>
                <span className="pc-mtext" data-i18n="User">
                  View Products
                </span>
              </Link>
            </li>

            <li className="pc-item">
              <Link to="/viewbrands" className="pc-link">
                <span className="pc-micon">
                  <FiTag />
                </span>
                <span className="pc-mtext" data-i18n="User">
                  View Brands
                </span>
              </Link>
            </li>

            <li className="pc-item">
              <Link to="/vieworders" className="pc-link">
                <span className="pc-micon">
                  <FiTruck />
                </span>
                <span className="pc-mtext" data-i18n="User">
                  Manage Orders
                </span>
              </Link>
            </li>

            {/* Add the Analytics link here */}
            <li className="pc-item">
              <Link to="/analysis" className="pc-link">
                <span className="pc-micon">
                  <FiBarChart2 />
                </span>
                <span className="pc-mtext" data-i18n="Analytics">
                  Analytics
                </span>
              </Link>
            </li>
          </ul>

          <div className="card nav-action-card bg-brand-color-4">
            <div
              className="card-body"
              style={{ backgroundImage: 'url("images/nav-card-bg.svg")' }}
            >
              <h5 className="text-dark">Help Center</h5>
              <p className="text-dark text-opacity-75">
                Please contact us for more questions.
              </p>
              <a
                // href="https://phoenixcoded.support-hub.io/"
                href="#"
                className="btn btn-primary"
                target="_blank"
              >
                Go to help Center
              </a>
            </div>
          </div>
        </div>

        <div className="card pc-user-card">
          <div className="card-body">
            <div className="d-flex align-items-center">
              <div style={{ position: "relative" }} ref={dropdownRef}>
                <img 
                  src="/lightable/images/avatar-1.jpg" 
                  alt="Admin" 
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    cursor: "pointer",
                    border: "2px solid #ddd"
                  }}
                  onClick={() => setShowDropdown(!showDropdown)}
                /> &nbsp;&nbsp;

                {showDropdown && (
                  <div style={{
                    position: "absolute",
                    left: "0px",
                    top: "-120px",
                    minWidth: "220px",
                    boxShadow: "0px 4px 8px rgba(0,0,0,0.15)",
                    borderRadius: "8px",
                    backgroundColor: "#fff",
                    padding: "12px",
                    zIndex: 9999,
                    marginRight: "-180px",
                    border: "1px solid #ddd",
                    marginBottom: "100px"
                  }}>
                    <div style={{ textAlign: "center", paddingBottom: "10px" }}>
                      <strong>Mann Gandhi</strong>
                      <p style={{ margin: "5px 0", color: "#777" }}>Username: Admin77</p>
                      <p style={{ margin: "5px 0", color: "#777" }}>Role: Administrator</p>
                    </div>
                    <hr style={{ margin: "8px 0", border: "0.5px solid #ddd" }} />
                    <button 
                      style={{
                        width: "100%",
                        backgroundColor: "#dc3545",
                        color: "#fff",
                        padding: "8px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }} 
                      onClick={handleLogout}
                    >
                      <FiLogOut style={{ marginRight: "5px" }} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
              
              <div className="flex-grow-1 ms-3">
                <div className="dropdown">
                  <a
                    href="#"
                    className="arrow-none dropdown-toggle"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    data-bs-offset="0,20"
                  > 
                    <div className="d-flex align-items-center">
                      <div className="flex-grow-1 me-2">
                        <h6 className="mb-0">Mann Gandhi</h6>
                        <small>Administrator</small>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="btn btn-icon btn-link-secondary avtar">
                          
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Sidebar;