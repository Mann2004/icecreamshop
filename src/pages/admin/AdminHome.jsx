// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router"; // Import useNavigate for navigation
// import { db } from "../../firebase"; // Import Firebase config
// import { collection, getDocs } from "firebase/firestore";
// import Sidebar from "../../component/admin/Sidebar";
// import Header from "../../component/admin/Header";
// import PageTitle from "../../component/admin/PageTitle";
// import Footer from "../../component/admin/Footer";
// import { FaBox, FaTags, FaUsers, FaShoppingCart } from "react-icons/fa";

// function AdminHome() {
//   const [totalProducts, setTotalProducts] = useState(0);
//   const [totalBrands, setTotalBrands] = useState(0);
//   const [totalUsers, setTotalUsers] = useState(0);
//   const [totalOrders, setTotalOrders] = useState(0);

//   const navigate = useNavigate(); // Initialize navigation

//   const fetchCountsFromFirestore = async () => {
//     try {
//       const productsSnapshot = await getDocs(collection(db, "products1"));
//       setTotalProducts(productsSnapshot.size);

//       const brandsSnapshot = await getDocs(collection(db, "brands"));
//       setTotalBrands(brandsSnapshot.size);

//       const userSnapshot = await getDocs(collection(db, "users"));
//       setTotalUsers(userSnapshot.size);
//       const orderSnapshot = await getDocs(collection(db, "orders"));
//       setTotalOrders(orderSnapshot.size);
//     } catch (error) {
//       console.error("Error fetching Firestore data:", error);
//     }
//   };

//   useEffect(() => {
//     fetchCountsFromFirestore();
//   }, []);

//   return (
//     <div>
//       <Sidebar />
//       <Header />
//       <div className="pc-container">
//         <div className="pc-content">
//           <PageTitle title={""} />
//           <h2>Welcome Admin!!!</h2>
//           <br />

//           {/* Dashboard Summary Cards */}
//           <div className="row g-3">
//             {/* Total Users Card with Click Effect */}
//             <div className="col-md-3">
//               <div
//                 className="card h-100"
//                 onClick={() => navigate("/adminuser")} // Redirect to View Users page
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
//               >
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaUsers size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <br />
//                   <h4 className="title">Total Users</h4>
//                   <div className="amount h1">{totalUsers}</div>
//                 </div>
//               </div>
//             </div>

//             {/* Total Products */}
//             <div className="col-md-3">
//               <div className="card h-100"
//                 onClick={() => navigate("/viewproducts")} // Redirect to View Users page
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}>
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaBox size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <br />
//                   <h4 className="title">Total Products</h4>
//                   <div className="amount h1">{totalProducts}</div>
//                 </div>
//               </div>
//             </div>

//             {/* Total Brands */}
//             <div className="col-md-3">
//               <div className="card h-100"
//                 onClick={() => navigate("/viewbrands")} // Redirect to View Users page
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}>
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaTags size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <br />
//                   <h4 className="title">Total Brands</h4>
//                   <div className="amount h1">{totalBrands}</div>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-3">
//               <div
//                 className="card h-100"
//                 onClick={() => navigate("/vieworders")} // Redirect to View Orders page
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
//               >
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaShoppingCart size={50} className="text-primary mx-auto mb-2" /> {/* Updated icon */}
//                   </div>
//                   <br />
//                   <h4 className="title">Total Orders</h4>
//                   <div className="amount h1">{totalOrders}</div>
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default AdminHome;

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router";
// import { db } from "../../firebase";
// import { collection, getDocs } from "firebase/firestore";
// import Sidebar from "../../component/admin/Sidebar";
// import Header from "../../component/admin/Header";
// import PageTitle from "../../component/admin/PageTitle";
// import Footer from "../../component/admin/Footer";
// import { FaBox, FaTags, FaUsers, FaShoppingCart, FaRupeeSign } from "react-icons/fa";

// function AdminHome() {
//   const [totalProducts, setTotalProducts] = useState(0);
//   const [totalBrands, setTotalBrands] = useState(0);
//   const [totalUsers, setTotalUsers] = useState(0);
//   const [totalOrders, setTotalOrders] = useState(0);
//   const [totalRevenue, setTotalRevenue] = useState(0);

//   const navigate = useNavigate();

//   const fetchCountsFromFirestore = async () => {
//     try {
//       // Fetch total users
//       const usersSnapshot = await getDocs(collection(db, "users"));
//       setTotalUsers(usersSnapshot.size);

//       // Fetch total products
//       const productsSnapshot = await getDocs(collection(db, "products1"));
//       setTotalProducts(productsSnapshot.size);

//       // Fetch total brands
//       const brandsSnapshot = await getDocs(collection(db, "brands"));
//       setTotalBrands(brandsSnapshot.size);

//       // Fetch total orders
//       const ordersSnapshot = await getDocs(collection(db, "orders"));
//       setTotalOrders(ordersSnapshot.size);

//       // Get start and end of the current month
//       const now = new Date();
//       const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
//       const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

//       let revenueSum = 0;

//       ordersSnapshot.forEach((doc) => {
//         const orderData = doc.data();
//         if (orderData.date && orderData.amount) {
//           const orderDate = new Date(orderData.date);

//           if (orderDate >= startOfMonth && orderDate <= endOfMonth) {
//             revenueSum += Number(orderData.amount);
//           }
//         }
//       });

//       setTotalRevenue(revenueSum);

//     } catch (error) {
//       console.error("Error fetching Firestore data:", error);
//     }
//   };

//   useEffect(() => {
//     fetchCountsFromFirestore();
//   }, []);

//   return (
//     <div>
//       <Sidebar />
//       <Header />
//       <div className="pc-container">
//         <div className="pc-content">
//           <PageTitle title={""} />
//           <h2>Welcome Admin!!!</h2>
//           <br />

//           {/* Dashboard Summary Cards */}
//           <div className="row g-3">
//             {/* Total Users */}
//             <div className="col-md-3">
//               <div
//                 className="card h-100"
//                 onClick={() => navigate("/adminuser")}
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
//               >
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaUsers size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <h4 className="title">Total Users</h4>
//                   <div className="amount h1">{totalUsers}</div>
//                 </div>
//               </div>
//             </div>

//             {/* Total Products */}
//             <div className="col-md-3">
//               <div
//                 className="card h-100"
//                 onClick={() => navigate("/viewproducts")}
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
//               >
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaBox size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <h4 className="title">Total Products</h4>
//                   <div className="amount h1">{totalProducts}</div>
//                 </div>
//               </div>
//             </div>

//             {/* Total Brands */}
//             <div className="col-md-3">
//               <div
//                 className="card h-100"
//                 onClick={() => navigate("/viewbrands")}
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
//               >
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaTags size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <h4 className="title">Total Brands</h4>
//                   <div className="amount h1">{totalBrands}</div>
//                 </div>
//               </div>
//             </div>

//             {/* Total Orders */}
//             <div className="col-md-3">
//               <div
//                 className="card h-100"
//                 onClick={() => navigate("/vieworders")}
//                 style={{ cursor: "pointer", transition: "0.3s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
//               >
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaShoppingCart size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <h4 className="title">Total Orders</h4>
//                   <div className="amount h1">{totalOrders}</div>
//                 </div>
//               </div>
//             </div>

//             {/* Total Revenue */}
//             <div className="col-md-3">
//               <div className="card h-100">
//                 <div className="card-body text-center">
//                   <div className="card-icon">
//                     <FaRupeeSign size={50} className="text-primary mx-auto mb-2" />
//                   </div>
//                   <h4 className="title">Total Revenue (Recent Month)</h4>
//                   <div className="amount h1">₹ {totalRevenue.toFixed(2)}</div>
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default AdminHome;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { db } from "../../firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";
import Sidebar from "../../component/admin/Sidebar";
import Header from "../../component/admin/Header";
import Footer from "../../component/admin/Footer";
import { 
  FaBox, 
  FaTags, 
  FaUsers, 
  FaShoppingCart, 
  FaRupeeSign, 
  FaMoneyBillWave, 
  FaWallet, 
  FaPlus, 
  FaChartLine, 
  FaGift,
  FaTimes
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

function AdminHome() {
  const [stats, setStats] = useState({
    products: 0,
    brands: 0,
    users: 0,
    orders: 0,
    monthlyRevenue: 0,
    totalRevenue: 0,
    todayRevenue: 0,
    monthlyGrowth: 0,
    userGrowth: 0
  });

  const [currentMonthActivity, setCurrentMonthActivity] = useState([]);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponData, setCouponData] = useState({
    code: "",
    discount: "",
    minPurchase: "",
    validFrom: new Date().toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    isActive: true
  });
  const navigate = useNavigate();

  const fetchCountsFromFirestore = async () => {
    try {
      const [usersSnapshot, productsSnapshot, brandsSnapshot, ordersSnapshot] = await Promise.all([
        getDocs(collection(db, "users")),
        getDocs(collection(db, "products1")),
        getDocs(collection(db, "brands")),
        getDocs(collection(db, "orders"))
      ]);

      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
      const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
      const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

      let revenueSum = 0;
      let totalRevenueSum = 0;
      let todayRevenueSum = 0;
      let lastMonthRevenue = 0;

      const currentMonthUsers = usersSnapshot.docs.filter(doc => {
        const userData = doc.data();
        if (userData.createdAt) {
          const userDate = new Date(userData.createdAt.seconds * 1000);
          return userDate >= startOfMonth && userDate <= endOfMonth;
        }
        return false;
      });

      const currentMonthOrders = ordersSnapshot.docs.filter(doc => {
        const orderData = doc.data();
        if (orderData.date) {
          const orderDate = new Date(orderData.date);
          return orderDate >= startOfMonth && orderDate <= endOfMonth;
        }
        return false;
      });

      setCurrentMonthActivity([
        {
          type: "order",
          count: currentMonthOrders.length,
          icon: <FaShoppingCart className="text-primary" />,
          description: "orders placed this month"
        },
        {
          type: "user",
          count: currentMonthUsers.length,
          icon: <FaUsers className="text-success" />,
          description: "new users registered this month"
        }
      ]);

      ordersSnapshot.forEach((doc) => {
        const orderData = doc.data();
        if (orderData.date && orderData.amount) {
          const orderDate = new Date(orderData.date);
          const amount = Number(orderData.amount);

          totalRevenueSum += amount;

          if (orderDate >= startOfMonth && orderDate <= endOfMonth) {
            revenueSum += amount;
          }

          if (orderDate >= startOfDay && orderDate <= endOfDay) {
            todayRevenueSum += amount;
          }

          if (orderDate >= startOfLastMonth && orderDate <= endOfLastMonth) {
            lastMonthRevenue += amount;
          }
        }
      });

      const monthlyGrowth = lastMonthRevenue > 0 
        ? ((revenueSum - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1)
        : 100;

      setStats({
        products: productsSnapshot.size,
        brands: brandsSnapshot.size,
        users: usersSnapshot.size,
        orders: ordersSnapshot.size,
        monthlyRevenue: revenueSum,
        totalRevenue: totalRevenueSum,
        todayRevenue: todayRevenueSum,
        monthlyGrowth,
        userGrowth: 12.5
      });

    } catch (error) {
      console.error("Error fetching Firestore data:", error);
    }
  };

  const handleCouponChange = (e) => {
    const { name, value } = e.target;
    setCouponData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddCoupon = async (e) => {
    e.preventDefault();
    try {
      if (new Date(couponData.validFrom) > new Date(couponData.validUntil)) {
        alert("Valid Until date must be after Valid From date");
        return;
      }

      const colRef = collection(db, "coupons");
      await addDoc(colRef, {
        ...couponData,
        discount: Number(couponData.discount),
        minPurchase: Number(couponData.minPurchase),
        discountType: "percentage",
        createdAt: new Date().toISOString(),
        usedCount: 0
      });
      
      alert("Coupon added successfully!");
      setShowCouponModal(false);
      setCouponData({
        code: "",
        discount: "",
        minPurchase: "",
        validFrom: new Date().toISOString().split('T')[0],
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        isActive: true
      });
    } catch (error) {
      console.error("Error adding coupon:", error);
      alert("Failed to add coupon");
    }
  };

  useEffect(() => {
    fetchCountsFromFirestore();
  }, []);

  const StatCard = ({ icon, title, value, growth, navigateTo, color = "primary" }) => (
    <div 
      className={`card stat-card hover-effect ${navigateTo ? 'clickable' : ''}`}
      onClick={() => navigateTo && navigate(navigateTo)}
    >
      <div className="card-body text-center">
        <div className="mb-3">
          {React.cloneElement(icon, { 
            className: `text-${color}`, 
            size: 36 
          })}
        </div>
        {growth && (
          <span className={`badge bg-${growth > 0 ? 'success' : 'danger'}-subtle text-${growth > 0 ? 'success' : 'danger'} mb-2`}>
            {growth > 0 ? '+' : ''}{growth}% <FiArrowUpRight />
          </span>
        )}
        <h6 className="text-muted mb-1 fw-bold">{title}</h6>
        <h3 className="mb-0">
          {title.includes('Revenue') ? `₹ ${value.toLocaleString('en-IN')}` : value.toLocaleString('en-IN')}
        </h3>
      </div>
    </div>
  );

  return (
    <div>
      <Sidebar />
      <Header />
      <div className="pc-container">
        <div className="pc-content">
          
          <div className="dashboard-header mb-4">
            <h2>Welcome back, Admin!</h2>
            <p className="text-muted">Here's what's happening with your store this month</p>
          </div>

          <div className="row g-4">
            <div className="col-xl-3 col-md-6">
              <StatCard 
                icon={<FaUsers />} 
                title="Total Users" 
                value={stats.users} 
                navigateTo="/adminuser"
                color="info"
              />
            </div>

            <div className="col-xl-3 col-md-6">
              <StatCard 
                icon={<FaBox />} 
                title="Total Products" 
                value={stats.products} 
                navigateTo="/viewproducts"
                color="warning"
              />
            </div>

            <div className="col-xl-3 col-md-6">
              <StatCard 
                icon={<FaTags />} 
                title="Total Brands" 
                value={stats.brands} 
                navigateTo="/viewbrands"
                color="success"
              />
            </div>

            <div className="col-xl-3 col-md-6">
              <StatCard 
                icon={<FaShoppingCart />} 
                title="Total Orders" 
                value={stats.orders} 
                navigateTo="/vieworders"
                color="danger"
              />
            </div>

            <div className="col-xl-4 col-md-6">
              <StatCard 
                icon={<FaWallet />} 
                title="Today's Revenue" 
                value={stats.todayRevenue} 
                color="primary"
              />
            </div>

            <div className="col-xl-4 col-md-6">
              <StatCard 
                icon={<FaRupeeSign />} 
                title="Monthly Revenue" 
                value={stats.monthlyRevenue} 
                color="info"
              />
            </div>

            <div className="col-xl-4 col-md-6">
              <StatCard 
                icon={<FaMoneyBillWave />} 
                title="Total Revenue" 
                value={stats.totalRevenue} 
                color="success"
              />
            </div>
          </div>

          <div className="row mt-4 g-4">
            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-header bg-white border-0 py-3">
                  <h2 className="mb-0 fw-bold fs-4">
                    <FaChartLine className="text-danger me-2" /> &nbsp;
                    This Month's Activity
                  </h2>
                </div>
                <div className="card-body">
                  <div className="activity-list">
                    {currentMonthActivity.map((activity, index) => (
                      <div 
                        className="activity-item d-flex align-items-center p-3 rounded-3 mb-3" 
                        style={{
                          backgroundColor: 'rgba(248, 249, 250, 0.8)',
                          transition: 'all 0.3s ease'
                        }}
                        key={index}
                      >
                        <div className="me-4" style={{ minWidth: '50px' }}>
                          {React.cloneElement(activity.icon, { 
                            size: 32,
                            className: `${activity.icon.props.className} fs-3`
                          })}
                        </div>
                        <div className="activity-content">
                          <p className="mb-0 fw-bold fs-5">
                            {activity.count} {activity.type === 'order' ? 'Orders' : 'Users'}
                          </p>
                          <small className="text-muted fs-6">
                            {activity.description}
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-header bg-white border-0 py-3">
                  <h2 className="mb-0 fw-bold fs-6">
                    <FaPlus className="text-success me-2" />&nbsp;
                    Quick Actions
                  </h2>
                </div>
                <div className="card-body d-flex align-items-center">
                  <div className="row w-100 g-3 justify-content-center">
                    <div className="col-md-5">
                      <button 
                        className="btn btn-primary w-100 h-100 d-flex flex-column align-items-center justify-content-center py-3 rounded-3"
                        onClick={() => navigate("/addproduct")}
                        style={{
                          height: '100px',
                          transition: 'all 0.3s ease',
                          border: 'none'
                        }}
                      >
                        <div className="d-flex align-items-center">
                          <FaBox size={20} className="me-2" />
                        </div>
                        <span className="mt-2">Add Product</span>
                      </button>
                    </div>
                    <div className="col-md-5">
                      <button 
                        className="btn btn-success w-100 h-100 d-flex flex-column align-items-center justify-content-center py-3 rounded-3"
                        onClick={() => navigate("/addbrand")}
                        style={{
                          height: '100px',
                          transition: 'all 0.3s ease',
                          border: 'none'
                        }}
                      >
                        <div className="d-flex align-items-center">
                          <FaTags size={20} className="me-2" />
                        </div>
                        <span className="mt-2">Add Brand</span>
                      </button>
                    </div>
                    <div className="col-md-5">
                      <button 
                        className="btn btn-warning w-100 h-100 d-flex flex-column align-items-center justify-content-center py-3 rounded-3"
                        onClick={() => setShowCouponModal(true)}
                        style={{
                          height: '100px',
                          transition: 'all 0.3s ease',
                          border: 'none'
                        }}
                      >
                        <div className="d-flex align-items-center">
                          <FaGift size={20} className="me-2" />
                        </div>
                        <span className="mt-2">Add Coupon</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="modal-overlay" onClick={() => setShowCouponModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                <FaGift className="me-2 text-warning" /> &nbsp;
                Create New Coupon
              </h3>
              <button 
                className="close-modal"
                onClick={() => setShowCouponModal(false)}
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleAddCoupon} className="coupon-form">
              <div className="row">
                <div className="col-md-12 form-group">
                  <label>Coupon Code*</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="code"
                    value={couponData.code}
                    onChange={handleCouponChange}
                    placeholder="SUMMER20"
                    required
                  />
                  <small className="text-muted">Unique code customers will enter</small>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 form-group">
                  <label>Discount Percentage*</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    name="discount"
                    value={couponData.discount}
                    onChange={handleCouponChange}
                    min="1"
                    max="100"
                    placeholder="10"
                    required
                  />
                  <small className="text-muted">Enter percentage discount (1-100%)</small>
                </div>

                <div className="col-md-6 form-group">
                  <label>Minimum Purchase (₹)</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    name="minPurchase"
                    value={couponData.minPurchase}
                    onChange={handleCouponChange}
                    min="0"
                    placeholder="1000"
                  />
                  <small className="text-muted">Minimum order amount to apply coupon</small>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 form-group">
                  <label>Valid From*</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    name="validFrom"
                    value={couponData.validFrom}
                    onChange={handleCouponChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="col-md-6 form-group">
                  <label>Valid Until*</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    name="validUntil"
                    value={couponData.validUntil}
                    onChange={handleCouponChange}
                    min={couponData.validFrom}
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-outline-secondary" 
                  onClick={() => setShowCouponModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                >
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .dashboard-header {
          padding: 1rem 0;
          border-bottom: 1px solid #eee;
          margin-bottom: 1.5rem;
        }
        .stat-card {
          border-radius: 10px;
          border: none;
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.03);
          transition: transform 0.3s, box-shadow 0.3s;
          height: 100%;
        }
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.08);
        }
        .stat-card.clickable {
          cursor: pointer;
        }
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .activity-item:hover {
          background-color: rgba(248, 249, 250, 1) !important;
          transform: translateY(-2px);
          box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
        }
        
        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal-content {
          background: white;
          padding: 25px;
          border-radius: 10px;
          width: 90%;
          max-width: 500px;
          max-height: 85vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #eee;
        }
        .modal-header h3 {
          display: flex;
          align-items: center;
          margin: 0;
          font-size: 1.5rem;
          color: #333;
        }
        .close-modal {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #666;
          padding: 5px;
          transition: color 0.2s;
        }
        .close-modal:hover {
          color: #333;
        }
        .coupon-form {
          padding: 0 10px;
        }
        .form-group {
          margin-bottom: 15px;
        }
        .form-group label {
          display: block;
          margin-bottom: 5px;
          font-weight: 500;
          color: #495057;
          font-size: 0.9rem;
        }
        .form-control {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ced4da;
          border-radius: 4px;
          font-size: 0.9rem;
          transition: border-color 0.15s;
        }
        .form-control:focus {
          border-color: #80bdff;
          outline: 0;
          box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
        }
        .form-control[type="date"] {
          padding: 7px 12px;
        }
        small.text-muted {
          color: #6c757d;
          font-size: 0.8rem;
          display: block;
          margin-top: 4px;
        }
        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid #eee;
        }
        .btn {
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 500;
          font-size: 0.9rem;
          transition: all 0.2s;
        }
        .btn-outline-secondary {
          background: transparent;
          color: #6c757d;
          border: 1px solid #6c757d;
        }
        .btn-outline-secondary:hover {
          background: #6c757d;
          color: white;
        }
        .btn-primary {
          background: #0d6efd;
          color: white;
          border: none;
        }
        .btn-primary:hover {
          background: #0b5ed7;
        }
      `}</style>
    </div>
  );
}

export default AdminHome;