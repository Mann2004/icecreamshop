// import React, { useState, useEffect } from "react";
// import { db } from "../../firebase"; // Ensure Firebase is correctly imported
// import Sidebar from "../../component/admin/Sidebar";
// import Header from "../../component/admin/Header";
// import PageTitle from "../../component/admin/PageTitle";
// import Footer from "../../component/admin/Footer";
// import { collection, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore"; // Import deleteDoc

// function ViewOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Modal state
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedOrderItems, setSelectedOrderItems] = useState([]);
//   const [statusDropdown, setStatusDropdown] = useState(null);

//   // Fetch orders from Firestore
//   const fetchOrders = async () => {
//     try {
//       const ordersRef = collection(db, "orders"); // Ensure collection name is correct
//       const querySnapshot = await getDocs(ordersRef);

//       if (querySnapshot.empty) {
//         console.warn("No orders found in Firestore!");
//       }

//       const ordersList = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       setOrders(ordersList);
//     } catch (err) {
//       console.error("Error fetching orders:", err);
//       setError("Failed to fetch orders. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   // Function to open the modal and set the selected order's items
//   const handleOpenModal = (items) => {
//     console.log(items); // Debugging: Log the items array
//     setSelectedOrderItems(items);
//     setIsModalOpen(true);
//   };

//   // Function to close the modal
//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedOrderItems([]);
//   };

//   // Function to handle status change
//   const handleStatusChange = async (orderId) => {
//     try {
//       const orderRef = doc(db, "orders", orderId);
//       await updateDoc(orderRef, { status: "Paid" });

//       // Update UI instantly
//       setOrders((prevOrders) =>
//         prevOrders.map((order) =>
//           order.id === orderId ? { ...order, status: "Paid" } : order
//         )
//       );
//       setStatusDropdown(null); // Close dropdown after update
//     } catch (error) {
//       console.error("Error updating status:", error);
//       alert("Failed to update status. Try again.");
//     }
//   };

//   // Function to handle order deletion
//   const handleDeleteOrder = async (orderId) => {
//     try {
//       const confirmDelete = window.confirm("Are you sure you want to delete this order?");
//       if (!confirmDelete) return;

//       const orderRef = doc(db, "orders", orderId);
//       await deleteDoc(orderRef); // Delete the order from Firestore

//       // Update UI instantly
//       setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
//       alert("Order deleted successfully!");
//     } catch (error) {
//       console.error("Error deleting order:", error);
//       alert("Failed to delete order. Try again.");
//     }
//   };

//   return (
//     <div>
//       <Sidebar />
//       <Header />
//       <div className="pc-container">
//         <div className="pc-content">
//           <PageTitle title="View Orders" />
//           <br />

//           {loading && <p>Loading orders...</p>}
//           {error && <p style={{ color: "red" }}>{error}</p>}

//           {/* Orders Table */}
//           <div className="table-responsive">
//             <table className="table table-bordered text-center">
//               <thead className="table-dark">
//                 <tr>
//                   <th>Order ID</th>
//                   <th>Date</th>
//                   <th>Customer Name</th>
//                   <th>Email</th>
//                   <th>Total Amount</th>
//                   <th>Status</th>
//                   <th>Action</th> {/* New column for Delete button */}
//                 </tr>
//               </thead>
//               <tbody>
//                 {orders.length > 0 ? (
//                   orders.map((order) => (
//                     <tr key={order.id}>
//                       <td>
//                         <button
//                           className="order-id-btn"
//                           onClick={() => handleOpenModal(order.items)}
//                         >
//                           {order.id || "N/A"}
//                         </button>
//                       </td>
//                       <td>
//                         {order.date ? (
//                           !isNaN(new Date(order.date).getTime()) ? (
//                             `${new Date(order.date).toLocaleDateString("en-GB", {
//                               day: "2-digit",
//                               month: "2-digit",
//                               year: "numeric",
//                             })} ${new Date(order.date).toLocaleTimeString("en-GB", {
//                               hour: "2-digit",
//                               minute: "2-digit",
//                               hour12: true, // Enables AM/PM format
//                             })}`
//                           ) : (
//                             "Invalid Date Format"
//                           )
//                         ) : (
//                           "N/A"
//                         )}
//                       </td>
//                       <td>
//                         {order.firstName} {order.lastName}
//                       </td>
//                       <td>{order.email || "N/A"}</td>
//                       <td>₹{order.amount?.toFixed(2) || "N/A"}</td>
//                       <td>
//                         {order.status === "Paid" ? (
//                           <button
//                             style={{
//                               padding: "5px 10px",
//                               border: "none",
//                               borderRadius: "5px",
//                               color: "white",
//                               fontSize: "14px",
//                               cursor: "default",
//                               backgroundColor: "green",
//                             }}
//                           >
//                             Paid
//                           </button>
//                         ) : (
//                           <div style={{ position: "relative", display: "inline-block" }}>
//                             <button
//                               style={{
//                                 padding: "5px 10px",
//                                 border: "none",
//                                 borderRadius: "5px",
//                                 color: "white",
//                                 fontSize: "14px",
//                                 cursor: "pointer",
//                                 backgroundColor: "red",
//                               }}
//                               onClick={(e) => {
//                                 e.stopPropagation(); // Prevents unwanted closing when clicking dropdown
//                                 setStatusDropdown(statusDropdown === order.id ? null : order.id);
//                               }}
//                             >
//                               Pending ▼
//                             </button>

//                             {/* Dropdown Menu */}
//                             {statusDropdown === order.id && (
//                               <div
//                                 style={{
//                                   position: "absolute",
//                                   top: "30px",
//                                   left: "0",
//                                   background: "white",
//                                   border: "1px solid #ccc",
//                                   borderRadius: "5px",
//                                   padding: "5px",
//                                   boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.2)",
//                                   zIndex: "10",
//                                 }}
//                               >
//                                 <button
//                                   style={{
//                                     background: "green",
//                                     color: "white",
//                                     border: "none",
//                                     padding: "5px 10px",
//                                     borderRadius: "5px",
//                                     cursor: "pointer",
//                                     width: "100%",
//                                   }}
//                                   onClick={() => handleStatusChange(order.id)}
//                                 >
//                                   Mark as Paid
//                                 </button>
//                               </div>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       {/* Delete Button */}
//                       <td>
//                         <button
//                           style={{
//                             padding: "5px 10px",
//                             border: "none",
//                             borderRadius: "5px",
//                             color: "white",
//                             fontSize: "14px",
//                             cursor: "pointer",
//                             backgroundColor: "#007bff", // Changed to blue
//                           }}
//                           onClick={() => handleDeleteOrder(order.id)}
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="7" className="text-center">
//                       No orders available
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//       <Footer />

//       {/* Modal for Viewing Order Items */}
//       {isModalOpen && (
//         <div className="modal-overlay" onClick={handleCloseModal}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <h3>Order Items</h3>
//             <table className="table table-bordered">
//               <thead>
//                 <tr>
//                   <th>Item Name</th>
//                   <th>Quantity</th>
//                   <th>Price</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {selectedOrderItems.length > 0 ? (
//                   selectedOrderItems.map((item, index) => (
//                     <tr key={index}>
//                       <td>{item.name || "N/A"}</td>
//                       <td>{item.quantity || "N/A"}</td>
//                       <td>
//                         {item.tprice && typeof item.tprice === 'number' ? `₹${item.tprice.toFixed(2)}` : "N/A"}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="3" className="text-center">
//                       No items found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//             <button className="close-modal" onClick={handleCloseModal}>
//               ×
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Styles for the Modal */}
//       <style>{`
//         /* Modal Styling */
//         .modal-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.8);
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           z-index: 1000;
//         }
//         .modal-content {
//           position: relative;
//           background: white;
//           padding: 20px;
//           border-radius: 10px;
//           max-width: 600px;
//           width: 100%;
//           text-align: center;
//         }
//         .modal-content table {
//           width: 100%;
//           margin-bottom: 20px;
//         }
//         .close-modal {
//           position: absolute;
//           top: 10px;
//           right: 10px;
//           background: red;
//           color: white;
//           border: none;
//           font-size: 20px;
//           cursor: pointer;
//           border-radius: 50%;
//           width: 30px;
//           height: 30px;
//         }

//         /* Order ID Button Styling */
//         .order-id-btn {
//           background: none;
//           border: none;
//           color: #007bff;
//           cursor: pointer;
//           text-decoration: underline;
//         }
//         .order-id-btn:hover {
//           color: #0056b3;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default ViewOrders;


// import React, { useState, useEffect } from "react";
// import { db } from "../../firebase"; // Ensure Firebase is correctly imported
// import Sidebar from "../../component/admin/Sidebar";
// import Header from "../../component/admin/Header";
// import PageTitle from "../../component/admin/PageTitle";
// import Footer from "../../component/admin/Footer";
// import { collection, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore"; // Import deleteDoc
// import emailjs from "@emailjs/browser"; // Import EmailJS

// function ViewOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Modal state
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedOrderItems, setSelectedOrderItems] = useState([]);
//   const [statusDropdown, setStatusDropdown] = useState(null);

//   // Fetch orders from Firestore
//   const fetchOrders = async () => {
//     try {
//       const ordersRef = collection(db, "orders"); // Ensure collection name is correct
//       const querySnapshot = await getDocs(ordersRef);

//       if (querySnapshot.empty) {
//         console.warn("No orders found in Firestore!");
//       }

//       const ordersList = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       setOrders(ordersList);
//     } catch (err) {
//       console.error("Error fetching orders:", err);
//       setError("Failed to fetch orders. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   // Function to open the modal and set the selected order's items
//   const handleOpenModal = (items) => {
//     console.log(items); // Debugging: Log the items array
//     setSelectedOrderItems(items);
//     setIsModalOpen(true);
//   };

//   // Function to close the modal
//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedOrderItems([]);
//   };

//   // Function to handle status change
//   const handleStatusChange = async (orderId, order) => {
//     try {
//       const orderRef = doc(db, "orders", orderId);
//       await updateDoc(orderRef, { status: "Paid" });

//       // Update UI instantly
//       setOrders((prevOrders) =>
//         prevOrders.map((order) =>
//           order.id === orderId ? { ...order, status: "Paid" } : order
//         )
//       );
//       setStatusDropdown(null); // Close dropdown after update

//       // Send email to the user with payment details
//       sendPaymentSuccessEmail(order);
//     } catch (error) {
//       console.error("Error updating status:", error);
//       alert("Failed to update status. Try again.");
//     }
//   };

// // Function to send payment success email using EmailJS
// const sendPaymentSuccessEmail = (order) => {
//   const { email, id, amount, date, firstName, lastName, status } = order;

//   // Format the date and time
//   const formattedDate = new Date(date).toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
//   const formattedTime = new Date(date).toLocaleTimeString("en-GB", {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });

//   // Prepare template parameters
//   const templateParams = {
//     to_email: email,
//     customer_name: `${firstName} ${lastName}`, // Full name of the customer
//     payment_id: id, // Payment ID
//     order_date: formattedDate, // Formatted date
//     order_time: formattedTime, // Formatted time
//     total_amount: `₹${amount?.toFixed(2) || "N/A"}`, // Total amount paid
//     order_status: status, // Order status (e.g., "Paid")
//     message: "Thank you for your order at Vikas Ice Cream Shop! 🥳 Your payment has been successfully processed, and we’re thrilled to serve you our delicious ice creams.",
//   };

//   // Send email using EmailJS
//   emailjs
//     .send(
//       "service_rj0o1y3", 
//       "template_hp0jplk", 
//       templateParams,
//       "JEFcr_CpOvBKSb_My" // Replace with your EmailJS public key
//     )
//     .then(
//       (response) => {
//         console.log("Email sent successfully!", response.status, response.text);
//       },
//       (error) => {
//         console.error("Failed to send email:", error);
//       }
//     );
// };

//   // Function to handle order deletion
//   const handleDeleteOrder = async (orderId) => {
//     try {
//       const confirmDelete = window.confirm("Are you sure you want to delete this order?");
//       if (!confirmDelete) return;

//       const orderRef = doc(db, "orders", orderId);
//       await deleteDoc(orderRef); // Delete the order from Firestore

//       // Update UI instantly
//       setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
//       alert("Order deleted successfully!");
//     } catch (error) {
//       console.error("Error deleting order:", error);
//       alert("Failed to delete order. Try again.");
//     }
//   };

//   return (
//     <div>
//       <Sidebar />
//       <Header />
//       <div className="pc-container">
//         <div className="pc-content">
//           <PageTitle title="View Orders" />
//           <br />

//           {loading && <p>Loading orders...</p>}
//           {error && <p style={{ color: "red" }}>{error}</p>}

//           {/* Orders Table */}
//           <div className="table-responsive">
//             <table className="table table-bordered text-center">
//               <thead className="table-dark">
//                 <tr>
//                   <th>Order ID</th>
//                   <th>Date</th>
//                   <th>Customer Name</th>
//                   <th>Email</th>
//                   <th>Total Amount</th>
//                   <th>Status</th>
//                   <th>Action</th> {/* New column for Delete button */}
//                 </tr>
//               </thead>
//               <tbody>
//                 {orders.length > 0 ? (
//                   orders.map((order) => (
//                     <tr key={order.id}>
//                       <td>
//                         <button
//                           className="order-id-btn"
//                           onClick={() => handleOpenModal(order.items)}
//                         >
//                           {order.id || "N/A"}
//                         </button>
//                       </td>
//                       <td>
//                         {order.date ? (
//                           !isNaN(new Date(order.date).getTime()) ? (
//                             `${new Date(order.date).toLocaleDateString("en-GB", {
//                               day: "2-digit",
//                               month: "2-digit",
//                               year: "numeric",
//                             })} ${new Date(order.date).toLocaleTimeString("en-GB", {
//                               hour: "2-digit",
//                               minute: "2-digit",
//                               hour12: true, // Enables AM/PM format
//                             })}`
//                           ) : (
//                             "Invalid Date Format"
//                           )
//                         ) : (
//                           "N/A"
//                         )}
//                       </td>
//                       <td>
//                         {order.firstName} {order.lastName}
//                       </td>
//                       <td>{order.email || "N/A"}</td>
//                       <td>₹{order.amount?.toFixed(2) || "N/A"}</td>
//                       <td>
//                         {order.status === "Paid" ? (
//                           <button
//                             style={{
//                               padding: "5px 10px",
//                               border: "none",
//                               borderRadius: "5px",
//                               color: "white",
//                               fontSize: "14px",
//                               cursor: "default",
//                               backgroundColor: "green",
//                             }}
//                           >
//                             Paid
//                           </button>
//                         ) : (
//                           <div style={{ position: "relative", display: "inline-block" }}>
//                             <button
//                               style={{
//                                 padding: "5px 10px",
//                                 border: "none",
//                                 borderRadius: "5px",
//                                 color: "white",
//                                 fontSize: "14px",
//                                 cursor: "pointer",
//                                 backgroundColor: "red",
//                               }}
//                               onClick={(e) => {
//                                 e.stopPropagation(); // Prevents unwanted closing when clicking dropdown
//                                 setStatusDropdown(statusDropdown === order.id ? null : order.id);
//                               }}
//                             >
//                               Pending ▼
//                             </button>

//                             {/* Dropdown Menu */}
//                             {statusDropdown === order.id && (
//                               <div
//                                 style={{
//                                   position: "absolute",
//                                   top: "30px",
//                                   left: "0",
//                                   background: "white",
//                                   border: "1px solid #ccc",
//                                   borderRadius: "5px",
//                                   padding: "5px",
//                                   boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.2)",
//                                   zIndex: "10",
//                                 }}
//                               >
//                                 <button
//                                   style={{
//                                     background: "green",
//                                     color: "white",
//                                     border: "none",
//                                     padding: "5px 10px",
//                                     borderRadius: "5px",
//                                     cursor: "pointer",
//                                     width: "100%",
//                                   }}
//                                   onClick={() => handleStatusChange(order.id, order)}
//                                 >
//                                   Mark as Paid
//                                 </button>
//                               </div>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       {/* Delete Button */}
//                       <td>
//                         <button
//                           style={{
//                             padding: "5px 10px",
//                             border: "none",
//                             borderRadius: "5px",
//                             color: "white",
//                             fontSize: "14px",
//                             cursor: "pointer",
//                             backgroundColor: "#007bff", // Changed to blue
//                           }}
//                           onClick={() => handleDeleteOrder(order.id)}
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="7" className="text-center">
//                       No orders available
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//       <Footer />

//       {/* Modal for Viewing Order Items */}
//       {isModalOpen && (
//         <div className="modal-overlay" onClick={handleCloseModal}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <h3>Order Items</h3>
//             <table className="table table-bordered">
//               <thead>
//                 <tr>
//                   <th>Item Name</th>
//                   <th>Quantity</th>
//                   <th>Price</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {selectedOrderItems.length > 0 ? (
//                   selectedOrderItems.map((item, index) => (
//                     <tr key={index}>
//                       <td>{item.name || "N/A"}</td>
//                       <td>{item.quantity || "N/A"}</td>
//                       <td>
//                         {item.tprice && typeof item.tprice === 'number' ? `₹${item.tprice.toFixed(2)}` : "N/A"}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="3" className="text-center">
//                       No items found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//             <button className="close-modal" onClick={handleCloseModal}>
//               ×
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Styles for the Modal */}
//       <style>{`
//         /* Modal Styling */
//         .modal-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.8);
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           z-index: 1000;
//         }
//         .modal-content {
//           position: relative;
//           background: white;
//           padding: 20px;
//           border-radius: 10px;
//           max-width: 600px;
//           width: 100%;
//           text-align: center;
//         }
//         .modal-content table {
//           width: 100%;
//           margin-bottom: 20px;
//         }
//         .close-modal {
//           position: absolute;
//           top: 10px;
//           right: 10px;
//           background: red;
//           color: white;
//           border: none;
//           font-size: 20px;
//           cursor: pointer;
//           border-radius: 50%;
//           width: 30px;
//           height: 30px;
//         }

//         /* Order ID Button Styling */
//         .order-id-btn {
//           background: none;
//           border: none;
//           color: #007bff;
//           cursor: pointer;
//           text-decoration: underline;
//         }
//         .order-id-btn:hover {
//           color: #0056b3;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default ViewOrders;



import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import Sidebar from "../../component/admin/Sidebar";
import Header from "../../component/admin/Header";
import PageTitle from "../../component/admin/PageTitle";
import Footer from "../../component/admin/Footer";
import { collection, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";
import emailjs from "@emailjs/browser";
import { FiEye, FiTrash2 } from 'react-icons/fi';

function ViewOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleOrders, setVisibleOrders] = useState(5);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrderItems, setSelectedOrderItems] = useState([]);
  const [statusDropdown, setStatusDropdown] = useState(null);

  const fetchOrders = async () => {
    try {
      const ordersRef = collection(db, "orders");
      const querySnapshot = await getDocs(ordersRef);

      if (querySnapshot.empty) {
        console.warn("No orders found in Firestore!");
      }

      const ordersList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      ordersList.sort((a, b) => new Date(b.date) - new Date(a.date));
      setOrders(ordersList);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to fetch orders. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOpenModal = (items) => {
    setSelectedOrderItems(items);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOrderItems([]);
  };

  const handleStatusChange = async (orderId, order) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { status: "Paid" });

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status: "Paid" } : order
        )
      );
      setStatusDropdown(null);
      sendPaymentSuccessEmail(order);
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status. Try again.");
    }
  };

  const sendPaymentSuccessEmail = (order) => {
    const { email, id, amount, date, firstName, lastName, status } = order;

    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const formattedTime = new Date(date).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const templateParams = {
      to_email: email,
      customer_name: `${firstName} ${lastName}`,
      payment_id: id,
      order_date: formattedDate,
      order_time: formattedTime,
      total_amount: `₹${amount?.toFixed(2) || "N/A"}`,
      order_status: status,
    };

    emailjs
      .send(
        "service_rj0o1y3", 
        "template_hp0jplk", 
        templateParams,
        "JEFcr_CpOvBKSb_My"
      )
      .then(
        (response) => {
          console.log("Email sent successfully!", response.status, response.text);
        },
        (error) => {
          console.error("Failed to send email:", error);
        }
      );
  };

  const handleDeleteOrder = async (orderId) => {
    try {
      const confirmDelete = window.confirm("Are you sure you want to delete this order?");
      if (!confirmDelete) return;

      const orderRef = doc(db, "orders", orderId);
      await deleteDoc(orderRef);

      setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
      alert("Order deleted successfully!");
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Failed to delete order. Try again.");
    }
  };

  const loadMoreOrders = () => {
    setVisibleOrders((prevVisibleOrders) => prevVisibleOrders + 5);
  };

  return (
    <div>
      <Sidebar />
      <Header />
      
      <div className="pc-container">
        <div className="pc-content">
          <PageTitle title="View Orders" />
          
          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr style={{textAlign:"center"}}>
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Customer Name</th>
                      <th>Email</th>
                      <th>Total Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr>
                        <td colSpan="7" className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    )}
                    {error && (
                      <tr>
                        <td colSpan="7" className="text-center text-danger py-4">
                          {error}
                        </td>
                      </tr>
                    )}
                    {orders.length > 0 ? (
                      orders.slice(0, visibleOrders).map((order) => (
                        <tr key={order.id}>
                          <td style={{textAlign:"center"}}>{order.id || "N/A"}</td>
                          <td style={{textAlign:"center"}}>
                            {order.date ? (
                              !isNaN(new Date(order.date).getTime()) ? (
                                `${new Date(order.date).toLocaleDateString("en-GB", {
                                  day: "2-digit",
                                  month: "2-digit",
                                  year: "numeric",
                                })} ${new Date(order.date).toLocaleTimeString("en-GB", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true, 
                                })}`
                              ) : (
                                "Invalid Date Format"
                              )
                            ) : (
                              "N/A"
                            )}
                          </td>
                          <td style={{textAlign:"center"}}>
                            {order.firstName} {order.lastName}
                          </td>
                          <td style={{textAlign:"center"}}>{order.email || "N/A"}</td>
                          <td style={{textAlign:"center"}}>₹{order.amount?.toFixed(2) || "N/A"}</td>
                          <td style={{textAlign:"center"}}>
                            {order.status === "Paid" ? (
                              <span className="badge bg-success text-white py-2 px-3" style={{ fontSize: '0.9rem' }}>Paid</span>
                            ) : (
                              <div style={{ position: "relative", display: "inline-block" }}>
                                <span
                                  className="badge"
                                  style={{ 
                                    backgroundColor: '#ffdddd',
                                    color: '#dc3545',
                                    cursor: "pointer",
                                    padding: '0.5rem 1rem',
                                    fontSize: '0.9rem',
                                    borderRadius: '0.375rem'
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setStatusDropdown(statusDropdown === order.id ? null : order.id);
                                  }}
                                >
                                  Pending ▼
                                </span>
                                {statusDropdown === order.id && (
                                  <div
                                    style={{
                                      position: "absolute",
                                      top: "100%",
                                      left: "0",
                                      background: "white",
                                      border: "1px solid #ccc",
                                      borderRadius: "5px",
                                      padding: "5px",
                                      boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.2)",
                                      zIndex: "10",
                                      minWidth: "150px"
                                    }}
                                  >
                                    <button
                                      className="btn btn-sm w-100"
                                      style={{
                                        backgroundColor: '#07bc0c',
                                        color: 'white',
                                        border: 'none'
                                      }}
                                      onClick={() => handleStatusChange(order.id, order)}
                                    >
                                      Mark as Paid
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </td>
                          <td style={{textAlign:"center"}}>
                            <div className="d-flex gap-2 justify-content-center">
                              <button
                                className="btn btn-light btn-sm"
                                onClick={() => handleOpenModal(order.items)}
                                title="View Order Details"
                              >
                                <FiEye className="align-middle" />
                              </button>
                              <button
                                className="btn btn-soft-danger btn-sm"
                                onClick={() => handleDeleteOrder(order.id)}
                                title="Delete Order"
                              >
                                <FiTrash2 className="align-middle" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      !loading && !error && (
                        <tr>
                          <td colSpan="7" className="text-center py-4">
                            No orders available
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
                
                {/* Load More Button - Now properly integrated */}
                {orders.length > visibleOrders && (
                  <div className="text-center py-3" style={{ borderTop: '1px solid #dee2e6' }}>
                    <button
                      className="btn btn-primary px-4"
                      onClick={loadMoreOrders}
                    >
                      Load More
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />

      {/* Modal for Viewing Order Items */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Order Items</h3>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Quantity</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {selectedOrderItems.length > 0 ? (
                  selectedOrderItems.map((item, index) => (
                    <tr key={index}>
                      <td>{item.name || "N/A"}</td>
                      <td>{item.quantity || "N/A"}</td>
                      <td>
                        {item.tprice && typeof item.tprice === 'number' ?` ₹${item.tprice.toFixed(2)} `: "N/A"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center">
                      No items found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <button className="close-modal" onClick={handleCloseModal}>
              ×
            </button>
          </div>
        </div>
      )}

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(246, 236, 236, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal-content {
          position: relative;
          background: white;
          padding: 20px;
          border-radius: 10px;
          max-width: 600px;
          width: 100%;
          text-align: center;
        }
        .modal-content table {
          width: 100%;
          margin-bottom: 20px;
        }
        .close-modal {
          position: absolute;
          top: 10px;
          right: 10px;
          background: red;
          color: white;
          border: none;
          font-size: 20px;
          cursor: pointer;
          border-radius: 50%;
          width: 30px;
          height: 30px;
        }
      `}</style>
    </div>
  );
}

export default ViewOrders;