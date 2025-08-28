// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router";
// // import { db } from "../firebase"; // Import Firebase config
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "../../firebase";
// function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [adminData, setAdminData] = useState(null);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   // Fetch admin credentials from Firebase
//   useEffect(() => {
//     const fetchAdminCredentials = async () => {
//       try {
//         const querySnapshot = await getDocs(collection(db, "admins"));
//         const adminList = querySnapshot.docs.map((doc) => doc.data());
        
//         // Assuming only one admin entry in Firestore
//         if (adminList.length > 0) {
//           setAdminData(adminList[0]); // Store admin data
//         } else {
//           setError("Admin credentials not found.");
//         }
//       } catch (error) {
//         console.error("Error fetching admin credentials:", error);
//         setError("Error fetching admin credentials.");
//       }
//     };

//     fetchAdminCredentials();
//   }, []);

//   const handleLogin = () => {
//     if (!adminData) {
//       setError("Admin credentials not available.");
//       return;
//     }

//     if (email === adminData.unm && password === adminData.pwd) {
//       navigate("/addproduct"); // Redirect on success
//     } else {
//       setError("Invalid credentials. Please try again.");
//     }
//   };

//   return (
//     <div className="auth-main v1">
//       <div className="auth-wrapper">
//         <div className="auth-form">
//           <div className="card my-5">
//             <div className="card-body">
//               <div className="text-center">
//                 <img src="/lightable/images/img-auth-login.png" alt="Admin" className="img-fluid mb-3" />
//                 <h4 className="f-w-500 mb-1">Login with your credentials</h4>
//               </div>
//               {error && <p className="text-danger text-center">{error}</p>}
//               <div className="mb-3">
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Username"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//               </div>
//               <div className="mb-3">
//                 <input
//                   type="password"
//                   className="form-control"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//               </div>
//               <div className="d-grid mt-4">
//                 <button type="button" className="btn btn-primary" onClick={handleLogin}>
//                   Login
//                 </button>
//               </div>
//               {/* <div className="saprator my-3">
//                 <span>Or continue with</span>
//               </div>
//                           <div className="text-center">
//                               <ul className="list-inline mx-auto mt-3 mb-0">
//                                   <li className="list-inline-item">            
//                                      <a href="https://myaccount.google.com/" className="avtar avtar-s rounded-circle bg-googleplus" target="_blank">
//                                       <i className="fab fa-google text-white" />
//                                   </a>
//                                   </li>
//                               </ul>
//                           </div> */}
              
//             </div> 
              
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminLogin;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { FaLock, FaUser, FaSignInAlt, FaShieldAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminData, setAdminData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Color palette
  const colors = {
    primary: "#4a6cf7",
    primaryDark: "#3a5bd9",
    secondary: "#6c757d",
    success: "#28a745",
    danger: "#dc3545",
    light: "#f8f9fa",
    dark: "#343a40",
    background: "#f5f7ff",
    cardBg: "#ffffff",
    text: "#495057",
    textLight: "#6c757d"
  };

  // Fetch admin credentials
  useEffect(() => {
    const fetchAdminCredentials = async () => {
      try {
        setIsLoading(true);
        const querySnapshot = await getDocs(collection(db, "admins"));
        const adminList = querySnapshot.docs.map((doc) => doc.data());

        if (adminList.length > 0) {
          setAdminData(adminList[0]);
        } else {
          setError("Admin credentials not found.");
        }
      } catch (error) {
        console.error("Error fetching admin credentials:", error);
        setError("Failed to load admin credentials.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdminCredentials();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!adminData) {
      setError("Admin credentials not available.");
      return;
    }

    if (!email || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (email === adminData.unm && password === adminData.pwd) {
      onLogin("admin");
      navigate("/adminhome");
    } else {
      setError("Invalid credentials. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: colors.background,
      padding: "20px",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "100%",
          maxWidth: "440px",
          background: colors.cardBg,
          borderRadius: "16px",
          boxShadow: "0 12px 24px rgba(0, 0, 0, 0.08)",
          overflow: "hidden",
          border: `1px solid rgba(0, 0, 0, 0.05)`
        }}
      >
        {/* Header Section */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
          color: colors.light,
          padding: "32px 24px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{
            position: "absolute",
            top: "-50px",
            right: "-50px",
            width: "200px",
            height: "200px",
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: "50%"
          }}></div>
          <div style={{
            position: "absolute",
            bottom: "-30px",
            left: "-30px",
            width: "150px",
            height: "150px",
            background: "rgba(255, 255, 255, 0.07)",
            borderRadius: "50%"
          }}></div>
          
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              width: "80px",
              height: "80px",
              margin: "0 auto 20px",
              background: "rgba(255, 255, 255, 0.15)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(5px)",
              position: "relative"
            }}
          >
            <FaShieldAlt size={32} style={{ color: "white" }} />
          </motion.div>
          
          <h2 style={{ 
            margin: "0", 
            fontSize: "26px", 
            fontWeight: "700",
            position: "relative",
            letterSpacing: "-0.5px",
            color:"white"
          }}>Admin Portal</h2>
          <p style={{ 
            opacity: 0.9, 
            margin: "8px 0 0",
            fontSize: "14px",
            position: "relative"
          }}>Secure access to your dashboard</p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleLogin} style={{ padding: "32px" }}>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              style={{
                background: "#fff5f5",
                color: colors.danger,
                padding: "12px 16px",
                borderRadius: "8px",
                marginBottom: "24px",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                border: `1px solid rgba(220, 53, 69, 0.2)`
              }}
            >
              <FaLock size={14} />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Username Field */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              marginBottom: "10px",
              fontSize: "14px",
              color: colors.text,
              fontWeight: "500"
            }}>Username</label>
            <motion.div 
              whileHover={{ scale: 1.01 }}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center"
              }}
            >
              <div style={{
                position: "absolute",
                left: "16px",
                color: colors.textLight
              }}>
                <FaUser size={16} />
              </div>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 16px 14px 44px",
                  border: `1px solid #e9ecef`,
                  borderRadius: "8px",
                  fontSize: "15px",
                  transition: "all 0.3s ease",
                  outline: "none",
                  backgroundColor: "#f8f9fa",
                  color: colors.text
                }}
                placeholder="Enter admin username"
              />
            </motion.div>
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: "28px" }}>
            <label style={{
              display: "block",
              marginBottom: "10px",
              fontSize: "14px",
              color: colors.text,
              fontWeight: "500"
            }}>Password</label>
            <motion.div 
              whileHover={{ scale: 1.01 }}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center"
              }}
            >
              <div style={{
                position: "absolute",
                left: "16px",
                color: colors.textLight
              }}>
                <FaLock size={16} />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 16px 14px 44px",
                  border: `1px solid #e9ecef`,
                  borderRadius: "8px",
                  fontSize: "15px",
                  transition: "all 0.3s ease",
                  outline: "none",
                  backgroundColor: "#f8f9fa",
                  color: colors.text
                }}
                placeholder="Enter password"
              />
            </motion.div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ 
              scale: 1.02,
              boxShadow: `0 6px 12px rgba(74, 108, 247, 0.25)`
            }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "16px",
              background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              opacity: isLoading ? 0.8 : 1,
              boxShadow: `0 4px 8px rgba(74, 108, 247, 0.2)`,
              transition: "all 0.3s ease"
            }}
          >
            {isLoading ? (
              <div style={{
                width: "20px",
                height: "20px",
                border: `3px solid rgba(255, 255, 255, 0.3)`,
                borderTopColor: "white",
                borderRadius: "50%",
                animation: "spin 1s linear infinite"
              }} />
            ) : (
              <>
                <FaSignInAlt size={16} />
                <span>Login</span>
              </>
            )}
          </motion.button>

          {/* Footer Note */}
          <div style={{
            marginTop: "24px",
            textAlign: "center",
            fontSize: "13px",
            color: colors.textLight,
            lineHeight: 1.5
          }}>
            <p>Restricted access. Unauthorized entry prohibited.</p>
          </div>
        </form>
      </motion.div>

      {/* Global Styles */}
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          input:focus {
            border-color: ${colors.primary} !important;
            box-shadow: 0 0 0 3px rgba(238, 239, 243, 0.15);
            background: white !important;
          }
          body {
            margin: 0;
          }
        `}
      </style>
    </div>
  );
}

export default AdminLogin;