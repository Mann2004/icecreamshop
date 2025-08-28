// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// // import './App.css'
// import Login from './pages/Login'
// import Register from './pages/Register'
// import { Route, Routes } from 'react-router'
// import Home from './pages/Home'
// import About from './pages/About'
// import About1 from './pages/About1'
// import Contact from './pages/Contact'
// import Contact1 from './pages/Contact1'
// import Book from './pages/Book'

// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css'
// import Error from './pages/Error'
// import Shop from './pages/Shop'
// // import Shopdetails from './pages/Shopdetails'
// import Cart from './pages/Cart'
// import Handleimage from './pages/Handleimage'
// import Shopdetails from './pages/Shopdetails'
// import Dummy from './component/Dummy'
// import ForgotPass from './pages/ForgotPass'
// // import  AddProduct  from './pages/AddProduct'
// import Addproduct from './pages/admin/Addproduct'
// import AdminLogin from './pages/admin/AdminLogin'
// import AddBrand from './pages/admin/AddBrand'
// import AdminHome from './pages/admin/AdminHome'
// import ViewProducts from './pages/admin/ViewProducts'
// import ViewBrands from './pages/admin/ViewBrands'
// import MainPage from './pages/MainPage'
// import Checkout from './pages/Checkout'
// import Invoice from './pages/Invoice'
// import AdminUser from './pages/admin/AdminUser'
// import ViewOrders from './pages/admin/ViewOrders'
// import ThankYou from './pages/Thankyou'
// import InvoicePaid from './pages/InvoicePaid'
// import LoginWithOTP from './pages/LoginWithOTP'
// import VerifyOTP from './pages/VerifyOTP'




// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//      <ToastContainer />
//       <Routes>
//         <Route path='/home' element={<Home/>}/>
//         <Route path='/about' element={<About/>}/>
//         <Route path='/about1' element={<About1/>}/>
//         <Route path='/contact' element={<Contact/>}/>
//         <Route path='/contact1' element={<Contact1/>}/>
//         <Route path='/book' element={<Book/>}/>
//         <Route path='/login' element={<Login/>}/>
//         <Route path='/loginotp' element={<LoginWithOTP/>}/>
//         <Route path='/verifyotp' element={<VerifyOTP/>}/>
      
//         <Route path='/register' element={<Register/>}/>
//         <Route path='*' element={<Error/>}/>
//         <Route path='/shop' element={<Shop/>}/>
//         <Route path='/shopdetails/:productId' element={<Shopdetails/>}/>
//         <Route path='/cart' element={<Cart/>}/>
//         <Route path='/handleimage' element={<Handleimage/>}/>
//         <Route path='/dummy' element={<Dummy/>}/>
//         <Route path='/forgotpass' element={<ForgotPass/>}/>
//         <Route path='/addproduct' element={<Addproduct/>}/>
//         <Route path='/adminlogin' element={<AdminLogin/>}/>
//         <Route path='/addbrand' element={<AddBrand/>}/>
//         <Route path='/adminhome' element={<AdminHome/>}/>
//         <Route path='/viewproducts' element={<ViewProducts/>}/>
//         <Route path='/viewbrands' element={<ViewBrands/>}/>
//         <Route path='/' element={<MainPage/>}/>
//         <Route path='/checkout' element={<Checkout/>}/>
//         <Route path="/invoice/:orderId" element={<Invoice />} />
//         <Route path="/invoicepaid/:orderId" element={<InvoicePaid />} />
//         <Route path="/adminuser" element={<AdminUser />} />
//         <Route path="/vieworders" element={<ViewOrders />} />
//         <Route path="/thankyou" element={<ThankYou />} />
       



        



//       </Routes>
//     </>
//   )
// }

// export default App


// import { useState } from 'react';
// import { Route, Routes, Navigate } from 'react-router';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Home from './pages/Home';
// import About from './pages/About';
// import About1 from './pages/About1';
// import Contact from './pages/Contact';
// import Contact1 from './pages/Contact1';
// import Book from './pages/Book';
// import Error from './pages/Error';
// import Shop from './pages/Shop';
// import Cart from './pages/Cart';
// import Handleimage from './pages/Handleimage';
// import Shopdetails from './pages/Shopdetails';
// import Dummy from './component/Dummy';
// import ForgotPass from './pages/ForgotPass';
// import Addproduct from './pages/admin/Addproduct';
// import AdminLogin from './pages/admin/AdminLogin';
// import AddBrand from './pages/admin/AddBrand';
// import AdminHome from './pages/admin/AdminHome';
// import ViewProducts from './pages/admin/ViewProducts';
// import ViewBrands from './pages/admin/ViewBrands';
// import MainPage from './pages/MainPage';
// import Checkout from './pages/Checkout';
// import Invoice from './pages/Invoice';
// import AdminUser from './pages/admin/AdminUser';
// import ViewOrders from './pages/admin/ViewOrders';
// import ThankYou from './pages/Thankyou';
// import InvoicePaid from './pages/InvoicePaid';
// import LoginWithOTP from './pages/LoginWithOTP';
// import VerifyOTP from './pages/VerifyOTP';

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false); // Track login status
//   const [userRole, setUserRole] = useState(null); // Track user role (null, 'user', or 'admin')

//   return (
//     <>
//       <ToastContainer />
//       <Routes>
//         {/* Public Routes (accessible without login) */}
//         <Route path='/' element={<MainPage />} />
//         <Route path='/contact' element={<Contact />} />
//         <Route path='/about' element={<About />} />

//         {/* Authentication Routes (accessible without login) */}
//         <Route
//           path='/login'
//           element={<Login setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} />}
//         />
//         <Route
//           path='/adminlogin'
//           element={<AdminLogin setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} />}
//         />
//         <Route path='/loginotp' element={<LoginWithOTP />} />
//         <Route path='/verifyotp' element={<VerifyOTP />} />
//         <Route path='/register' element={<Register />} />
//         <Route path='/forgotpass' element={<ForgotPass />} />

//         {/* Protected User Routes (accessible only after user login) */}
//         {isLoggedIn && userRole === 'user' ? (
//           <>
//             <Route path='/home' element={<Home />} />
//             <Route path='/about1' element={<About1 />} />
//             <Route path='/contact1' element={<Contact1 />} />
//             <Route path='/book' element={<Book />} />
//             <Route path='/shop' element={<Shop />} />
//             <Route path='/shopdetails/:productId' element={<Shopdetails />} />
//             <Route path='/cart' element={<Cart />} />
//             <Route path='/handleimage' element={<Handleimage />} />
//             <Route path='/dummy' element={<Dummy />} />
//             <Route path='/checkout' element={<Checkout />} />
//             <Route path='/invoice/:orderId' element={<Invoice />} />
//             <Route path='/invoicepaid/:orderId' element={<InvoicePaid />} />
//             <Route path='/thankyou' element={<ThankYou />} />
//           </>
//         ) : (
//           <Route path='*' element={<Navigate to='/login' />} />
//         )}

//         {/* Protected Admin Routes (accessible only after admin login) */}
//         {isLoggedIn && userRole === 'admin' ? (
//           <>
//             <Route path='/adminhome' element={<AdminHome />} />
//             <Route path='/addproduct' element={<Addproduct />} />
//             <Route path='/addbrand' element={<AddBrand />} />
//             <Route path='/viewproducts' element={<ViewProducts />} />
//             <Route path='/viewbrands' element={<ViewBrands />} />
//             <Route path='/adminuser' element={<AdminUser />} />
//             <Route path='/vieworders' element={<ViewOrders />} />
//           </>
//         ) : (
//           <Route path='*' element={<Navigate to='/adminlogin' />} />
//         )}

//         {/* Fallback route for invalid paths */}
//         <Route path='*' element={<Error />} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import { useState, useEffect } from 'react';
import { Route, Routes, Navigate, useLocation } from 'react-router';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import About from './pages/About';
import About1 from './pages/About1';
import Contact from './pages/Contact';
import Contact1 from './pages/Contact1';
import Book from './pages/Book';
import Error from './pages/Error';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Handleimage from './pages/Handleimage';
import Shopdetails from './pages/Shopdetails';
import Dummy from './component/Dummy';
import ForgotPass from './pages/ForgotPass';
import Addproduct from './pages/admin/Addproduct';
import AdminLogin from './pages/admin/AdminLogin';
import AddBrand from './pages/admin/AddBrand';
import AdminHome from './pages/admin/AdminHome';
import ViewProducts from './pages/admin/ViewProducts';
import ViewBrands from './pages/admin/ViewBrands';
import MainPage from './pages/MainPage';
import Checkout from './pages/Checkout';
import Invoice from './pages/Invoice';
import AdminUser from './pages/admin/AdminUser';
import ViewOrders from './pages/admin/ViewOrders';
import ThankYou from './pages/Thankyou';
import InvoicePaid from './pages/InvoicePaid';
import LoginWithOTP from './pages/LoginWithOTP';
import VerifyOTP from './pages/VerifyOTP';
import Analysis from './pages/admin/Analysis';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track login status
  const [userRole, setUserRole] = useState(null); // Track user role (null, 'user', or 'admin')
  const location = useLocation(); // Get current route location

  // Initialize login state from localStorage on app load
  useEffect(() => {
    const storedIsLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const storedUserRole = localStorage.getItem('userRole');
    if (storedIsLoggedIn && storedUserRole) {
      setIsLoggedIn(true);
      setUserRole(storedUserRole);
    } else {
      setIsLoggedIn(false); // Ensure user is logged out if no valid stored session
      setUserRole(null);
    }
  }, []);

  // Handle login
  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userRole', role);
  };

  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
  };

  return (
    <>
      <ToastContainer />
      <Routes location={location} key={location.pathname}>
        {/* Public Routes (accessible without login) */}
        <Route path='/' element={<MainPage />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />

        {/* Authentication Routes (accessible without login) */}
        <Route
          path='/login'
          element={<Login onLogin={handleLogin} />}
        />
        <Route
          path='/adminlogin'
          element={<AdminLogin onLogin={handleLogin} />}
        />
        <Route path='/loginotp' element={<LoginWithOTP />} />
        <Route path='/verifyotp' element={<VerifyOTP />} />
        <Route path='/register' element={<Register />} />
        <Route path='/forgotpass' element={<ForgotPass />} />

        {/* Protected User Routes (accessible only after user login) */}
        {isLoggedIn && userRole === 'user' ? (
          <>
            <Route path='/home' element={<Home />} />
            <Route path='/about1' element={<About1 />} />
            <Route path='/contact1' element={<Contact1 />} />
            <Route path='/book' element={<Book />} />
            <Route path='/shop' element={<Shop />} />
            <Route path='/shopdetails/:productId' element={<Shopdetails />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/handleimage' element={<Handleimage />} />
            <Route path='/dummy' element={<Dummy />} />
            <Route path='/checkout' element={<Checkout />} />
            <Route path='/invoice/:orderId' element={<Invoice />} />
            <Route path='/invoicepaid/:orderId' element={<InvoicePaid />} />
            <Route path='/thankyou' element={<ThankYou />} />
          </>
        ) : null}

        {/* Protected Admin Routes (accessible only after admin login) */}
        {isLoggedIn && userRole === 'admin' ? (
          <>
            <Route path='/adminhome' element={<AdminHome />} />
            <Route path='/addproduct' element={<Addproduct />} />
            <Route path='/addbrand' element={<AddBrand />} />
            <Route path='/viewproducts' element={<ViewProducts />} />
            <Route path='/viewbrands' element={<ViewBrands />} />
            <Route path='/adminuser' element={<AdminUser />} />
            <Route path='/vieworders' element={<ViewOrders />} />
            <Route path='/analysis' element={<Analysis />} />
          </>
        ) : null}

        {/* Fallback route for invalid paths */}
        <Route path='*' element={<Error />} />
      </Routes>
    </>
  );
}

export default App;
