import { useState } from "react";
import { useNavigate } from "react-router";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar2 from "../component/Navbar2";
import Pagetitle from "../component/Pagetitle";
import Subscribe from "../component/Subscribe";
import { error, success } from "../unit/message";

function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false); // Loading state for OTP verification
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp === "" || otp.length !== 6) {
      error("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      // Step 3: Verify OTP
      const confirmationResult = window.confirmationResult;
      const result = await confirmationResult.confirm(otp);

      if (result.user) {
        success("OTP verified successfully!");
        navigate("/home"); // Redirect to home page after successful verification
      }
    } catch (err) {
      error(`Failed to verify OTP: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <Navbar2 />
      <Pagetitle title="Verify OTP" />
      <section className="login-area ptb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="login-form">
                <h2>Verify OTP</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Enter OTP</label>
                    <input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      type="text"
                      className="form-control"
                      placeholder="Enter 6-digit OTP"
                      maxLength="6"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="default-btn"
                    disabled={loading} // Disable button while loading
                  >
                    {loading ? "Verifying OTP..." : "Verify OTP"}
                  </button>
                </form>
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

export default VerifyOTP;



