import { useState } from "react";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
 import Pagetitle from "../component/Pagetitle";
import { sendPasswordResetEmail } from "firebase/auth"; 
import { auth } from "../firebase";
import Subscribe from "../component/Subscribe";
import { error, success } from "../unit/message";
import Navbar2 from "../component/Navbar2";

function ForgotPassword() {
  let [email, setEmail] = useState("");

  async function send(e) {
    e.preventDefault();

    if (email === "") {
      error("Please enter your email");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      success("Password reset email sent successfully. Please check your inbox.");
    } catch (err) {
      error("Failed to send password reset email. Please check your email and try again.");
      console.error(err.message);
    }

    setEmail("");
  }

  return (
    <>
      <div>
        <Header />
        <Navbar2 />
        <Pagetitle title="Forgot Password" />
        <section className="signup-area ptb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 col-md-12">
                <div className="signup-form">
                  <h2>Forgot Password</h2>
                  <form>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                      />
                    </div>
                    <button onClick={send} type="submit" className="default-btn">
                      Send Reset Email
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END SIGNUP AREA */}
        {/* START SUBSCRIBE AREA */}
        <Subscribe />
        <Footer />
        <div className="go-top">
          <i className="bx bx-chevrons-up" />
        </div>
        {/* END GO TOP AREA */}
      </div>
    </>
  );
}

export default ForgotPassword;
