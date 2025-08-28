// import { useState } from "react";
// import { useNavigate, Link } from "react-router";
// import Footer from "../component/Footer";
// import Header from "../component/Header";
// import Navbar2 from "../component/Navbar2";
// import Pagetitle from "../component/Pagetitle";
// import Subscribe from "../component/Subscribe";

// import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
// import { auth, db } from "../firebase";
// import { doc, setDoc, getDoc } from "firebase/firestore";
// import { error, success } from "../unit/message";
// import { FaGoogle } from "react-icons/fa";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [pwd, setPwd] = useState("");
//   const navigate = useNavigate();
//   const provider = new GoogleAuthProvider();

//   async function submit(e) {
//     e.preventDefault();

//     if (email === "" || pwd === "") {
//       error("Login not successful: Please enter email and password.");
//       return;
//     }

//     try {
//       const userCredential = await signInWithEmailAndPassword(auth, email, pwd);
//       const user = userCredential.user;

//       if (user) {
//         const userRef = doc(db, "users", user.uid);
//         const userSnap = await getDoc(userRef);
//         const currentTime = new Date();

//         if (userSnap.exists()) {
//           await setDoc(userRef, { recentLogin: currentTime }, { merge: true });
//         } else {
//           await setDoc(userRef, {
//             email: email,
//             createdAt: currentTime,
//             recentLogin: currentTime,
//             loginMethod: "Email/Password",
//           });
//         }

//         success("Login successful");
//         navigate("/home");
//       }

//       setEmail("");
//       setPwd("");
//     } catch (err) {
//       error(`Login failed: ${err.message}`);
//     }
//   }

//   async function googleLogin(e) {
//     e.preventDefault();
//     try {
//       const userCredential = await signInWithPopup(auth, provider);
//       const user = userCredential.user;
//       const email = user.email;
//       const username = email.split("@")[0];
//       const userRef = doc(db, "users", user.uid);
//       const userSnap = await getDoc(userRef);
//       const currentTime = new Date();

//       if (userSnap.exists()) {
//         await setDoc(userRef, { recentLogin: currentTime }, { merge: true });
//       } else {
//         await setDoc(userRef, {
//           name: username,
//           email: email,
//           createdAt: currentTime,
//           recentLogin: currentTime,
//           loginMethod: "Google",
//         });
//       }

//       success("Google login successful");
//       navigate("/home");
//     } catch (err) {
//       error(`Google login failed: ${err.message}`);
//     }
//   }

//   return (
//     <>
//       <Header />
//       <Navbar2 />
//       <Pagetitle title="Login" />
//       <section className="login-area ptb-70">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12 col-md-12">
//               <div className="login-form">
//                 <h2>Login</h2>
//                 <form>
//                   <div className="form-group">
//                     <label>Email</label>
//                     <input
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       type="email"
//                       className="form-control"
//                       placeholder="Enter your email"
//                       required
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label>Password</label>
//                     <input
//                       value={pwd}
//                       onChange={(e) => setPwd(e.target.value)}
//                       type="password"
//                       className="form-control"
//                       placeholder="Enter your password"
//                       required
//                     />
//                   </div>
//                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                     <button onClick={submit} type="submit" className="default-btn">
//                       Log In
//                     </button>
//                     <Link to="/forgotpass" style={{ fontSize: "14px", color: "#007bff", textDecoration: "none" }}>
//                       Forgot Password?
//                     </Link>
//                   </div>
//                   <br />
//                   <button onClick={googleLogin} type="button" className="default-btn google-btn">
//                     <FaGoogle style={{ fontSize: "20px", color: "#FFFFFF", marginRight: "10px" }} />
//                     Sign in with Google
//                   </button>
//                   <p className="subtext" style={{ marginTop: 20 }}>
//                     Don't have an account? <Link to="/register">Create an Account</Link>
//                   </p>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       <Subscribe />
//       <Footer />
//     </>
//   );
// }

// export default Login; 

// import { useState } from "react";
// import { useNavigate, Link } from "react-router"; // Updated import
// import Footer from "../component/Footer";
// import Header from "../component/Header";
// import Navbar2 from "../component/Navbar2";
// import Pagetitle from "../component/Pagetitle";
// import Subscribe from "../component/Subscribe";

// import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
// import { auth, db } from "../firebase";
// import { doc, setDoc, getDoc } from "firebase/firestore";
// import { error, success } from "../unit/message";
// import { FaGoogle, FaMobileAlt } from "react-icons/fa"; // Added FaMobileAlt for mobile icon

// function Login() {
//   const [email, setEmail] = useState("");
//   const [pwd, setPwd] = useState("");
//   const navigate = useNavigate();
//   const provider = new GoogleAuthProvider();

//   async function submit(e) {
//     e.preventDefault();

//     if (email === "" || pwd === "") {
//       error("Login not successful: Please enter email and password.");
//       return;
//     }

//     try {
//       const userCredential = await signInWithEmailAndPassword(auth, email, pwd);
//       const user = userCredential.user;

//       if (user) {
//         const userRef = doc(db, "users", user.uid);
//         const userSnap = await getDoc(userRef);
//         const currentTime = new Date();

//         if (userSnap.exists()) {
//           await setDoc(userRef, { recentLogin: currentTime }, { merge: true });
//         } else {
//           await setDoc(userRef, {
//             email: email,
//             createdAt: currentTime,
//             recentLogin: currentTime,
//             loginMethod: "Email/Password",
//           });
//         }

//         success("Login successful");
//         navigate("/home");
//       }

//       setEmail("");
//       setPwd("");
//     } catch (err) {
//       error(`Login failed: ${err.message}`);
//     }
//   }

//   async function googleLogin(e) {
//     e.preventDefault();
//     try {
//       const userCredential = await signInWithPopup(auth, provider);
//       const user = userCredential.user;
//       const email = user.email;
//       const username = email.split("@")[0];
//       const userRef = doc(db, "users", user.uid);
//       const userSnap = await getDoc(userRef);
//       const currentTime = new Date();

//       if (userSnap.exists()) {
//         await setDoc(userRef, { recentLogin: currentTime }, { merge: true });
//       } else {
//         await setDoc(userRef, {
//           name: username,
//           email: email,
//           createdAt: currentTime,
//           recentLogin: currentTime,
//           loginMethod: "Google",
//         });
//       }

//       success("Google login successful");
//       navigate("/home");
//     } catch (err) {
//       error(`Google login failed: ${err.message}`);
//     }
//   }

//   return (
//     <>
//       <Header />
//       <Navbar2 />
//       <Pagetitle title="Login" />
//       <section className="login-area ptb-70">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12 col-md-12">
//               <div className="login-form">
//                 <h2>Login</h2>
//                 <form>
//                   <div className="form-group">
//                     <label>Email</label>
//                     <input
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       type="email"
//                       className="form-control"
//                       placeholder="Enter your email"
//                       required
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label>Password</label>
//                     <input
//                       value={pwd}
//                       onChange={(e) => setPwd(e.target.value)}
//                       type="password"
//                       className="form-control"
//                       placeholder="Enter your password"
//                       required
//                     />
//                   </div>
//                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                     <button onClick={submit} type="submit" className="default-btn">
//                       Log In
//                     </button>
//                     <Link to="/forgotpass" style={{ fontSize: "14px", color: "#007bff", textDecoration: "none" }}>
//                       Forgot Password?
//                     </Link>
//                   </div>
//                   <br />
//                   <button onClick={googleLogin} type="button" className="default-btn google-btn">
//                     <FaGoogle style={{ fontSize: "20px", color: "#FFFFFF", marginRight: "10px" }} />
//                     Sign in with Google
//                   </button> &nbsp;&nbsp;
//                   <button
//                     onClick={() => navigate("/loginotp")} // Redirect to OTP login page
//                     type="button"
//                     className="default-btn mobile-btn"
//                     style={{ marginTop: "10px" }}
//                   >
//                     <FaMobileAlt style={{ fontSize: "20px", color: "#FFFFFF", marginRight: "10px" }} />
//                     Login with Mobile Number
//                   </button>
//                   <p className="subtext" style={{ marginTop: 20 }}>
//                     Don't have an account? <Link to="/register">Create an Account</Link>
//                   </p>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       <Subscribe />
//       <Footer />
//     </>
//   );
// }

// export default Login;


import { useState } from "react";
import { useNavigate, Link } from "react-router"; // Updated import
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar2 from "../component/Navbar2";
import Pagetitle from "../component/Pagetitle";
import Subscribe from "../component/Subscribe";

import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { error, success } from "../unit/message";
import { FaGoogle, FaMobileAlt } from "react-icons/fa"; // Added FaMobileAlt for mobile icon

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();

  async function submit(e) {
    e.preventDefault();

    if (email === "" || pwd === "") {
      error("Login not successful: Please enter email and password.");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pwd);
      const user = userCredential.user;

      if (user) {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        const currentTime = new Date();

        if (userSnap.exists()) {
          await setDoc(userRef, { recentLogin: currentTime }, { merge: true });
        } else {
          await setDoc(userRef, {
            email: email,
            createdAt: currentTime,
            recentLogin: currentTime,
            loginMethod: "Email/Password",
          });
        }

        success("Login successful");
        onLogin("user"); // Call onLogin with role 'user'
        navigate("/home"); // Redirect to user dashboard
      }

      setEmail("");
      setPwd("");
    } catch (err) {
      error(`Login failed: ${err.message}`);
    }
  }

  async function googleLogin(e) {
    e.preventDefault();
    try {
      const userCredential = await signInWithPopup(auth, provider);
      const user = userCredential.user;
      const email = user.email;
      const username = email.split("@")[0];
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);
      const currentTime = new Date();

      if (userSnap.exists()) {
        await setDoc(userRef, { recentLogin: currentTime }, { merge: true });
      } else {
        await setDoc(userRef, {
          name: username,
          email: email,
          createdAt: currentTime,
          recentLogin: currentTime,
          loginMethod: "Google",
        });
      }

      success("Google login successful");
      onLogin("user"); // Call onLogin with role 'user'
      navigate("/home"); // Redirect to user dashboard
    } catch (err) {
      error(`Google login failed: ${err.message}`);
    }
  }

  return (
    <>
      <Header />
      <Navbar2 />
      <Pagetitle title="Login" />
      <section className="login-area ptb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="login-form">
                <h2>Login</h2>
                <form>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input
                      value={pwd}
                      onChange={(e) => setPwd(e.target.value)}
                      type="password"
                      className="form-control"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <button onClick={submit} type="submit" className="default-btn">
                      Log In
                    </button>
                    <Link to="/forgotpass" style={{ fontSize: "14px", color: "#007bff", textDecoration: "none" }}>
                      Forgot Password?
                    </Link>
                  </div>
                 
                  <button onClick={googleLogin} type="button" className="default-btn google-btn">
                    <FaGoogle style={{ fontSize: "20px", color: "#FFFFFF", marginRight: "10px" }} />
                    Sign in with Google
                  </button> &nbsp;&nbsp;
                  {/* <button
                    onClick={() => navigate("/loginotp")} // Redirect to OTP login page
                    type="button"
                    className="default-btn mobile-btn"
                    style={{ marginTop: "10px" }}
                  >
                    <FaMobileAlt style={{ fontSize: "20px", color: "#FFFFFF", marginRight: "10px" }} />
                    Login with Mobile Number
                  </button> */}
                  <p className="subtext" style={{ marginTop: 20 }}>
                    Don't have an account? <Link to="/register">Create an Account</Link>
                  </p>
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

export default Login;