// import { useState } from "react";
// import { useNavigate } from "react-router";
// import Footer from "../component/Footer";
// import Header from "../component/Header";
// import Navbar2 from "../component/Navbar2";
// import Pagetitle from "../component/Pagetitle";
// import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
// import { auth } from "../firebase";
// import { db } from "../firebase"; // Import Firestore
// import { doc, setDoc } from "firebase/firestore"; // Import Firestore methods
// import Subscribe from "../component/Subscribe";
// import { error, success } from "../unit/message";

// function Register() {
//   let [name, setName] = useState("");
//   let [email, setEmail] = useState("");
//   let [pwd, setPwd] = useState("");
//   let [cpwd, setCPwd] = useState("");

//   const navigate = useNavigate();

//   async function send(e) {
//     e.preventDefault();

//     if (email === "" || pwd === "" || name === "") {
//       error("All fields are required");
//       return;
//     }

//     if (pwd !== cpwd) {
//       error("Password and Confirm Password do not match");
//       return;
//     }

//     try {
//       const userCreation = await createUserWithEmailAndPassword(auth, email, pwd);
//       const user = userCreation.user;

//       await updateProfile(user, { displayName: name });

//       // Store user details in Firestore
//       await setDoc(doc(db, "users", user.uid), {
//         name: name,
//         email: email,
//         password: pwd, // Usually, passwords should not be stored in Firestore for security reasons.
//         createdAt: new Date(),
//       });

//       success("Registration successful!");
      
//       // Redirect to login page
//       navigate("/login");
//     } catch (err) {
//       error(err.message);
//     }

//     // Clear input fields
//     setName("");
//     setEmail("");
//     setPwd("");
//     setCPwd("");
//   }

//   return (
//     <>
//       <div>
//         <Header />
//         <Navbar2 />
//         <Pagetitle title="Register" />
//         <section className="signup-area ptb-70">
//           <div className="container">
//             <div className="row">
//               <div className="col-lg-12 col-md-12">
//                 <div className="signup-form">
//                   <h2>Signup</h2>
//                   <form onSubmit={send}>
//                     <div className="form-group">
//                       <label>Username</label>
//                       <input
//                         onChange={(e) => setName(e.target.value)}
//                         value={name}
//                         type="text"
//                         className="form-control"
//                         placeholder="Username"
//                         required
//                       />
//                     </div>
//                     <div className="form-group">
//                       <label>Email</label>
//                       <input
//                         onChange={(e) => setEmail(e.target.value)}
//                         value={email}
//                         type="email"
//                         className="form-control"
//                         placeholder="Email"
//                         required
//                       />
//                     </div>
//                     <div className="form-group">
//                       <label>Password</label>
//                       <input
//                         onChange={(e) => setPwd(e.target.value)}
//                         value={pwd}
//                         type="password"
//                         className="form-control"
//                         placeholder="Password"
//                         required
//                       />
//                     </div>
//                     <div className="form-group">
//                       <label>Confirm Password</label>
//                       <input
//                         onChange={(e) => setCPwd(e.target.value)}
//                         value={cpwd}
//                         type="password"
//                         className="form-control"
//                         placeholder="Confirm Password"
//                         required
//                       />
//                     </div>
//                     <p className="description">
//                       The password should be at least eight characters long. To make it stronger, use upper and lower case letters, numbers, and one special character like @ ! ? $ % ^ &amp; ).
//                     </p>
//                     <button type="submit" className="default-btn">Signup</button>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//         <Subscribe />
//         <Footer />
//         <div className="go-top">
//           <i className="bx bx-chevrons-up" />
//         </div>
//       </div>
//     </>
//   );
// }

// export default Register;

import { useState } from "react";
import { useNavigate } from "react-router"; // Updated import
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar2 from "../component/Navbar2";
import Pagetitle from "../component/Pagetitle";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../firebase"; // Import Firestore
import { doc, setDoc } from "firebase/firestore"; // Import Firestore methods
import Subscribe from "../component/Subscribe";
import { error, success } from "../unit/message";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [cpwd, setCPwd] = useState("");
  const [phoneNumber, setPhoneNumber] = useState(""); // New state for phone number

  const navigate = useNavigate();

  async function send(e) {
    e.preventDefault();

    if (email === "" || pwd === "" || name === "" || phoneNumber === "") {
      error("All fields are required");
      return;
    }

    if (pwd !== cpwd) {
      error("Password and Confirm Password do not match");
      return;
    }

    if (phoneNumber.length !== 10) {
      error("Please enter a valid 10-digit phone number.");
      return;
    }

    try {
      const userCreation = await createUserWithEmailAndPassword(auth, email, pwd);
      const user = userCreation.user;

      await updateProfile(user, { displayName: name });

      // Store user details in Firestore
      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: email,
        phoneNumber: phoneNumber, // Add phone number to Firestore
        createdAt: new Date(),
      });

      success("Registration successful!");
      
      // Redirect to login page
      navigate("/login");
    } catch (err) {
      error(err.message);
    }

    // Clear input fields
    setName("");
    setEmail("");
    setPwd("");
    setCPwd("");
    setPhoneNumber("");
  }

  return (
    <>
      <div>
        <Header />
        <Navbar2 />
        <Pagetitle title="Register" />
        <section className="signup-area ptb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 col-md-12">
                <div className="signup-form">
                  <h2>Signup</h2>
                  <form onSubmit={send}>
                    <div className="form-group">
                      <label>Username</label>
                      <input
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                        type="text"
                        className="form-control"
                        placeholder="Username"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        value={phoneNumber}
                        type="tel"
                        className="form-control"
                        placeholder="Phone Number"
                        maxLength="10"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Password</label>
                      <input
                        onChange={(e) => setPwd(e.target.value)}
                        value={pwd}
                        type="password"
                        className="form-control"
                        placeholder="Password"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Confirm Password</label>
                      <input
                        onChange={(e) => setCPwd(e.target.value)}
                        value={cpwd}
                        type="password"
                        className="form-control"
                        placeholder="Confirm Password"
                        required
                      />
                    </div>
                    <p className="description">
                      The password should be at least eight characters long. To make it stronger, use upper and lower case letters, numbers, and one special character like @ ! ? $ % ^ &amp; ).
                    </p>
                    <button type="submit" className="default-btn">Signup</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Subscribe />
        <Footer />
        <div className="go-top">
          <i className="bx bx-chevrons-up" />
        </div>
      </div>
    </>
  );
}

export default Register;