import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar2 from "../component/Navbar2";
import Pagetitle from "../component/Pagetitle";
import Subscribe from "../component/Subscribe";
import { FaMobileAlt } from "react-icons/fa";
import { error, success } from "../unit/message";
import { auth, db } from "../firebase"; // Import Firebase auth and Firestore
import { collection, query, where, getDocs } from "firebase/firestore"; // Firestore query methods
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth"; // Firebase Phone Auth methods

function LoginWithOTP() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [loading, setLoading] = useState(false); // Loading state for OTP sending
  const navigate = useNavigate();

  // Initialize reCAPTCHA
  useEffect(() => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible", // Use invisible reCAPTCHA
          callback: () => {
            // reCAPTCHA solved, allow OTP sending
          },
        }
      );
    }

    // Cleanup function to clear reCAPTCHA on component unmount
    return () => {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mobileNumber === "" || mobileNumber.length !== 10) {
      error("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Check if the mobile number is registered
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("phoneNumber", "==", mobileNumber));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        error("Mobile number is not registered.");
        setLoading(false);
        return;
      }

      // Step 2: Send OTP using Firebase Phone Authentication
      const formattedPhoneNumber = `+91${mobileNumber}`; // Add country code (e.g., +91 for India)
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        formattedPhoneNumber,
        window.recaptchaVerifier
      );

      // Store the confirmation result in session storage
      window.confirmationResult = confirmationResult;

      success(`OTP sent to ${mobileNumber}`);
      navigate("/verifyotp"); // Redirect to OTP verification page
    } catch (err) {
      error(`Failed to send OTP: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <Navbar2 />
      <Pagetitle title="Login with OTP" />
      <section className="login-area ptb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="login-form">
                <h2>Login with Mobile Number</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Mobile Number</label>
                    <input
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      type="tel"
                      className="form-control"
                      placeholder="Enter your mobile number"
                      maxLength="10"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="default-btn mobile-btn"
                    disabled={loading} // Disable button while loading
                  >
                    {loading ? "Sending OTP..." : "Send OTP"}
                    <FaMobileAlt style={{ fontSize: "20px", color: "#FFFFFF", marginRight: "10px" }} />
                  </button>
                  <p className="subtext" style={{ marginTop: 20 }}>
                    <Link to="/login">Back to Email Login</Link>
                  </p>
                </form>
                {/* reCAPTCHA container */}
                <div id="recaptcha-container"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Subscribe />
      <Footer />
    </>
  );
}

export default LoginWithOTP;

