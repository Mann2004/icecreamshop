import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router";
import { useCartStore } from "../Store/cart";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";

function Navbar() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const [username, setUsername] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          setUsername(userSnap.data().name);
        } else {
          setUsername(user.email.split("@")[0]); // Extract username before '@' for Google login
        }
        setIsLoggedIn(true);
      } else {
        setUsername(null);
        setIsLoggedIn(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUsername(null);
    setIsLoggedIn(false);
    clearCart(); // Clear cart items on logout
    navigate("/"); // Redirect to homepage
  };

  return (
    <>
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
                      <NavLink to="/home" className="nav-link">Home</NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink to="/shop" className="nav-link">Shop</NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink to="/about1" className="nav-link">About Us</NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink to="/contact1" className="nav-link">Contact Us</NavLink>
                    </li>
                  </ul>

                  {/* Right-Side Section */}
                  <div className="nav-others-option desktop d-flex align-items-center">
                    {/* Cart Button with Icon */}
                    <div className="option-item cart-section">
                      <NavLink to="/Cart" className="cart-btn">
                        <i className="bx bx-shopping-bag" />
                        <span>{cart.length}</span>
                      </NavLink>
                    </div>

                    {/* Show Username & Logout Button After Login */}
                    {isLoggedIn && (
                      <div className="d-flex align-items-center">
                        <span className="username-text">Hello, {username}!</span>
                        <button className="logout-btn" onClick={handleLogout}>Logout</button>
                      </div>
                    )}
                  </div>
                  {/* End Right-Side Section */}
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* CSS (same as before, with minor alignment fixes) */}
      <style jsx>{`
        .nav-area {
          width: 100%;
          background: white;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
        .navbar-brand img {
          height: 50px;
        }
        .nav-others-option {
          display: flex;
          align-items: center;
        }
        .cart-section {
          margin-right: 15px;
        }
        .cart-btn {
          font-size: 18px;
          font-weight: bold;
          display: flex;
          align-items: center;
        }
        .cart-btn i {
          font-size: 24px;
          margin-right: 5px;
        }
        .username-text {
          font-size: 16px;
          font-weight: bold;
          color: #333;
          margin-left: 10px;
        }
        .logout-btn {
          background-color: red;
          color: white;
          border: none;
          padding: 5px 10px;
          margin-left: 10px;
          border-radius: 5px;
          cursor: pointer;
          font-weight: bold;
        }
        .logout-btn:hover {
          background-color: darkred;
        }
      `}</style>
    </>
  );
}

export default Navbar;
