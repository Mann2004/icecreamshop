// import { useLocation, useNavigate } from "react-router";
// import React from "react";
// import { FaHome } from "react-icons/fa"; // Import the home icon
// import QRCode from "react-qr-code"; // Import the QRCode component

// function Invoice() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const orderDetails = location.state?.orderDetails;

//   if (!orderDetails) {
//     return <h2>No Invoice Found</h2>;
//   }

//   // Destructure billingDetails from orderDetails
//   const { firstName, lastName, address, email, phone, paymentId, date, amount, items } = orderDetails;

//   // Function to handle the "Home" button click
//   const handleRemove = () => {
//     navigate("/home"); // Redirect to the home page
//   };

//   // Generate the URL for the invoice
//   const invoiceUrl = `${window.location.origin}/invoice/${paymentId}`;

//   return (
//     <div
//       style={{
//         maxWidth: "800px",
//         margin: "20px auto",
//         padding: "20px",
//         border: "1px solid #ddd",
//         backgroundColor: "#fff",
//         boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
//         fontFamily: "Arial, sans-serif",
//         position: "relative", // Added for positioning the "Home" button
//       }}
//     >
//       {/* Home Icon Button */}
//       <button
//         style={{
//           position: "absolute",
//           top: "10px",
//           right: "10px",
//           padding: "10px",
//           backgroundColor: "#007bff", // Blue color for home icon
//           color: "#fff",
//           border: "none",
//           borderRadius: "50%", // Circular button
//           fontSize: "16px",
//           cursor: "pointer",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           width: "40px",
//           height: "40px",
//           boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
//         }}
//         onClick={handleRemove}
//       >
//         <FaHome /> {/* Home icon */}
//       </button>

//       {/* Header Section */}
//       <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
//         <img
//           src="/ice/assets/images/logo.png"
//           alt="Vikas IceCream Shop Logo"
//           style={{ width: "100px", height: "100px", marginRight: "20px" }}
//         />
//         <div>
//           <h1 style={{ margin: "0", fontSize: "24px", color: "#333" }}>Vikas IceCream Shop</h1><br></br>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}><strong>Owner:</strong> Mann Gandhi</p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Shop Address:</strong> 123 Ice Cream Street, Ahmedabad, India
//           </p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Email:</strong> manngandhi1784@gmail.com | Phone: 9875053291
//           </p>
//         </div>
//       </div>

//       <hr />

//       {/* Invoice Details Section */}
//       <div>
//         <h2 style={{ marginBottom: "10px", fontSize: "20px", color: "#333" }}>Invoice</h2>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Number:</strong> {paymentId}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Date:</strong> {new Date(date).toLocaleDateString()}
//             </p>
//           </div>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Name:</strong> {firstName} {lastName}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Address:</strong> {address}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Email:</strong> {email}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Phone:</strong> {phone}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Order Items Table */}
//       <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
//         <thead>
//           <tr>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Item
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Quantity
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Unit Price (₹)
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Total Price (₹)
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((item, index) => (
//             <tr key={index}>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.name}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.quantity}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{item.discountedPrice || item.price}
//               </td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{(item.discountedPrice || item.price) * item.quantity}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Total Amount Section */}
//       <div style={{ textAlign: "right", marginBottom: "20px" }}>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Subtotal:</strong> ₹{(amount - amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>GST (12.5%):</strong> ₹{(amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Total Amount:</strong> ₹{amount.toFixed(2)}
//         </p>
//       </div>

//       {/* QR Code Section */}
//       <div style={{ textAlign: "center", margin: "20px 0" }}>
//         <h3 style={{ marginBottom: "10px", fontSize: "18px", color: "#333" }}>Scan to View Invoice</h3>
//         <div style={{ display: "inline-block", padding: "10px", border: "1px solid #ddd", borderRadius: "5px" }}>
//           <QRCode value={invoiceUrl} size={128} />
//         </div>
//         <p style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
//           Scan this QR code to view your invoice on another device.
//         </p>
//       </div>

//       {/* Footer Section */}
//       <div style={{ textAlign: "center", marginTop: "20px", paddingTop: "10px", borderTop: "1px solid #ddd" }}>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>Thank you for shopping with us!</p>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//           For any inquiries, please contact us at manngandhi1784@gmail.com or call 9875053291.
//         </p>
//       </div>

//       {/* Print/Download Button */}
//       <button
//         style={{
//           display: "block",
//           width: "100%",
//           padding: "10px",
//           backgroundColor: "#007bff",
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           fontSize: "16px",
//           cursor: "pointer",
//           textAlign: "center",
//           marginTop: "20px",
//         }}
//         onClick={() => window.print()}
//       >
//         Download 
//       </button>
//     </div>
//   );
// }

// export default Invoice; 

// import { useLocation, useNavigate } from "react-router";
// import React, { useState } from "react";
// import { FaHome, FaEnvelope } from "react-icons/fa"; // Import the home and envelope icons
// import QRCode from "react-qr-code"; // Import the QRCode component
// import emailjs from "@emailjs/browser"; // Import EmailJS

// function Invoice() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const orderDetails = location.state?.orderDetails;
//   const [isSending, setIsSending] = useState(false); // State for loading indicator

//   if (!orderDetails) {
//     return <h2>No Invoice Found</h2>;
//   }

//   // Destructure billingDetails from orderDetails
//   const { firstName, lastName, address, email, phone, paymentId, date, amount, items } = orderDetails;

//   // Function to handle the "Home" button click
//   const handleRemove = () => {
//     navigate("/home"); // Redirect to the home page
//   };

//   // Generate the URL for the invoice
//   const invoiceUrl = `${window.location.origin}/invoice/${paymentId}`;

//   // Function to send the invoice via email
//   const sendInvoiceEmail = async () => {
//     setIsSending(true); // Show loading indicator

//     try {
//       // Replace with your EmailJS credentials
//       const serviceId = "service_rj0o1y3";
//       const templateId = "template_g1hw6xa";
//       const userId = "JEFcr_CpOvBKSb_My";

//       // Prepare email data
//       const templateParams = {
//         customer_name: `${firstName} ${lastName}`,
//         customer_email: email,
//         invoice_url: invoiceUrl,
//         invoice_id: paymentId,
//         invoice_date: new Date(date).toLocaleDateString(),
//         total_amount: `₹${amount.toFixed(2)}`,
//       };

//       // Send email using EmailJS
//       await emailjs.send(serviceId, templateId, templateParams, userId);

//       alert("Invoice sent successfully to your email!");
//     } catch (error) {
//       console.error("Failed to send email:", error);
//       alert("Failed to send invoice. Please try again.");
//     } finally {
//       setIsSending(false); // Hide loading indicator
//     }
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "800px",
//         margin: "20px auto",
//         padding: "20px",
//         border: "1px solid #ddd",
//         backgroundColor: "#fff",
//         boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
//         fontFamily: "Arial, sans-serif",
//         position: "relative", // Added for positioning the "Home" button
//       }}
//     >
//       {/* Home Icon Button */}
//       <button
//         style={{
//           position: "absolute",
//           top: "10px",
//           right: "10px",
//           padding: "10px",
//           backgroundColor: "#007bff", // Blue color for home icon
//           color: "#fff",
//           border: "none",
//           borderRadius: "50%", // Circular button
//           fontSize: "16px",
//           cursor: "pointer",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           width: "40px",
//           height: "40px",
//           boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
//         }}
//         onClick={handleRemove}
//       >
//         <FaHome /> {/* Home icon */}
//       </button>

//       {/* Header Section */}
//       <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
//         <img
//           src="/ice/assets/images/logo.png"
//           alt="Vikas IceCream Shop Logo"
//           style={{ width: "100px", height: "100px", marginRight: "20px" }}
//         />
//         <div>
//           <h1 style={{ margin: "0", fontSize: "24px", color: "#333" }}>Vikas IceCream Shop</h1><br></br>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}><strong>Owner:</strong> Mann Gandhi</p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Shop Address:</strong> 123 Ice Cream Street, Ahmedabad, India
//           </p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Email:</strong> manngandhi1784@gmail.com | Phone: 9875053291
//           </p>
//         </div>
//       </div>

//       <hr />

//       {/* Invoice Details Section */}
//       <div>
//         <h2 style={{ marginBottom: "10px", fontSize: "20px", color: "#333" }}>Invoice</h2>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Number:</strong> {paymentId}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Date:</strong> {new Date(date).toLocaleDateString()}
//             </p>
//           </div>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Name:</strong> {firstName} {lastName}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Address:</strong> {address}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Email:</strong> {email}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Phone:</strong> {phone}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Order Items Table */}
//       <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
//         <thead>
//           <tr>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Item
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Quantity
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Unit Price (₹)
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Total Price (₹)
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((item, index) => (
//             <tr key={index}>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.name}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.quantity}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{item.discountedPrice || item.price}
//               </td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{(item.discountedPrice || item.price) * item.quantity}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Total Amount Section */}
//       <div style={{ textAlign: "right", marginBottom: "20px" }}>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Subtotal:</strong> ₹{(amount - amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>GST (12.5%):</strong> ₹{(amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Total Amount:</strong> ₹{amount.toFixed(2)}
//         </p>
//       </div>

//       {/* QR Code Section */}
//       <div style={{ textAlign: "center", margin: "20px 0" }}>
//         <h3 style={{ marginBottom: "10px", fontSize: "18px", color: "#333" }}>Scan to View Invoice</h3>
//         <div style={{ display: "inline-block", padding: "10px", border: "1px solid #ddd", borderRadius: "5px" }}>
//           <QRCode value={invoiceUrl} size={128} />
//         </div>
//         <p style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
//           Scan this QR code to view your invoice on another device.
//         </p>
//       </div>

//       {/* Footer Section */}
//       <div style={{ textAlign: "center", marginTop: "20px", paddingTop: "10px", borderTop: "1px solid #ddd" }}>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>Thank you for shopping with us!</p>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//           For any inquiries, please contact us at manngandhi1784@gmail.com or call 9875053291.
//         </p>
//       </div>

//       {/* Print/Download Button */}
//       <button
//         style={{
//           display: "block",
//           width: "100%",
//           padding: "10px",
//           backgroundColor: "#007bff",
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           fontSize: "16px",
//           cursor: "pointer",
//           textAlign: "center",
//           marginTop: "20px",
//         }}
//         onClick={() => window.print()}
//       >
//         Download 
//       </button>

//       {/* Send Invoice via Email Button */}
//       <button
//         style={{
//           display: "block",
//           width: "100%",
//           padding: "10px",
//           backgroundColor: "#28a745", // Green color for email button
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           fontSize: "16px",
//           cursor: "pointer",
//           textAlign: "center",
//           marginTop: "10px",
//         }}
//         onClick={sendInvoiceEmail}
//         disabled={isSending} // Disable button while sending
//       >
//         {isSending ? "Sending..." : "Send Invoice to Email"} <FaEnvelope />
//       </button>
//     </div>
//   );
// }

// export default Invoice;




// import { useLocation, useNavigate } from "react-router";
// import React, { useState } from "react";
// import { FaHome, FaEnvelope } from "react-icons/fa"; // Import the home and envelope icons
// import QRCode from "react-qr-code"; // Import the QRCode component
// import emailjs from "@emailjs/browser"; // Import EmailJS
// import { db } from "../firebase";
// import { doc, getDoc } from "firebase/firestore";

// function Invoice() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const orderDetails = location.state?.orderDetails;
//   const [isSending, setIsSending] = useState(false); // State for loading indicator

//   if (!orderDetails) {
//     return <h2>No Invoice Found</h2>;
//   }

//   // Destructure billingDetails from orderDetails
//   const { firstName, lastName, address, email, phone, paymentId, date, amount, items } = orderDetails;

//   // Function to handle the "Home" button click
//   const handleRemove = () => {
//     navigate("/home"); // Redirect to the home page
//   };

//   // Generate the URL for the invoice
//   const invoiceUrl = `${window.location.origin}/invoice/${paymentId}`;

//   // Function to send the invoice via email
//   const sendInvoiceEmail = async () => {
//     setIsSending(true); // Show loading indicator

//     try {
//       // Fetch the latest order details from the database
//       const orderRef = doc(db, "orders", paymentId); // Use paymentId as the document ID
//       const orderSnap = await getDoc(orderRef);

//       if (!orderSnap.exists()) {
//         throw new Error("Order not found in the database!");
//       }

//       const orderData = orderSnap.data();

//       // Replace with your EmailJS credentials
//       const serviceId = "service_rj0o1y3";
//       const templateId = "template_g1hw6xa";
//       const userId = "JEFcr_CpOvBKSb_My";

//       // Prepare email data using the latest order details
//       const templateParams = {
//         customer_name: `${orderData.firstName} ${orderData.lastName}`,
//         customer_email: orderData.email, // Use the customer's email address
//         order_id: orderData.paymentId,
//         order_date: new Date(orderData.date).toLocaleDateString(),
//         order_time: new Date(orderData.date).toLocaleTimeString(),
//         total_amount: `₹${orderData.amount.toFixed(2)}`,
//         payment_status: orderData.status === "Paid" ? "✅ Paid" : "⏳ Pending",
//         delivery_address: orderData.address,
//         order_status: "Processing", // Update dynamically based on order status
//         items: orderData.items
//           .map(
//             (item) =>
//               `${item.name} (Quantity: ${item.quantity}, Price: ₹${item.discountedPrice || item.price})`
//           )
//           .join("\n"), // Format items for email
//       };

//       // Send email using EmailJS
//       await emailjs.send(serviceId, templateId, templateParams, userId);

//       alert("Invoice sent successfully to your email!");
//     } catch (error) {
//       console.error("Failed to send email:", error);
//       alert("Failed to send invoice. Please try again.");
//     } finally {
//       setIsSending(false); // Hide loading indicator
//     }
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "800px",
//         margin: "20px auto",
//         padding: "20px",
//         border: "1px solid #ddd",
//         backgroundColor: "#fff",
//         boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
//         fontFamily: "Arial, sans-serif",
//         position: "relative", // Added for positioning the "Home" button
//       }}
//     >
//       {/* Home Icon Button */}
//       <button
//         style={{
//           position: "absolute",
//           top: "10px",
//           right: "10px",
//           padding: "10px",
//           backgroundColor: "#007bff", // Blue color for home icon
//           color: "#fff",
//           border: "none",
//           borderRadius: "50%", // Circular button
//           fontSize: "16px",
//           cursor: "pointer",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           width: "40px",
//           height: "40px",
//           boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
//         }}
//         onClick={handleRemove}
//       >
//         <FaHome /> {/* Home icon */}
//       </button>

//       {/* Header Section */}
//       <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
//         <img
//           src="/ice/assets/images/logo.png"
//           alt="Vikas IceCream Shop Logo"
//           style={{ width: "100px", height: "100px", marginRight: "20px" }}
//         />
//         <div>
//           <h1 style={{ margin: "0", fontSize: "24px", color: "#333" }}>Vikas IceCream Shop</h1><br></br>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}><strong>Owner:</strong> Mann Gandhi</p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Shop Address:</strong> 123 Ice Cream Street, Ahmedabad, India
//           </p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Email:</strong> manngandhi1784@gmail.com | Phone: 9875053291
//           </p>
//         </div>
//       </div>

//       <hr />

//       {/* Invoice Details Section */}
//       <div>
//         <h2 style={{ marginBottom: "10px", fontSize: "20px", color: "#333" }}>Invoice</h2>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Number:</strong> {paymentId}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Date:</strong> {new Date(date).toLocaleDateString()}
//             </p>
//           </div>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Name:</strong> {firstName} {lastName}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Address:</strong> {address}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Email:</strong> {email}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Phone:</strong> {phone}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Order Items Table */}
//       <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
//         <thead>
//           <tr>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Item
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Quantity
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Unit Price (₹)
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Total Price (₹)
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((item, index) => (
//             <tr key={index}>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.name}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.quantity}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{item.discountedPrice || item.price}
//               </td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{(item.discountedPrice || item.price) * item.quantity}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Total Amount Section */}
//       <div style={{ textAlign: "right", marginBottom: "20px" }}>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Subtotal:</strong> ₹{(amount - amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>GST (12.5%):</strong> ₹{(amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Total Amount:</strong> ₹{amount.toFixed(2)}
//         </p>
//       </div>

//       {/* QR Code Section */}
//       <div style={{ textAlign: "center", margin: "20px 0" }}>
//         <h3 style={{ marginBottom: "10px", fontSize: "18px", color: "#333" }}>Scan to View Invoice</h3>
//         <div style={{ display: "inline-block", padding: "10px", border: "1px solid #ddd", borderRadius: "5px" }}>
//           <QRCode value={invoiceUrl} size={128} />
//         </div>
//         <p style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
//           Scan this QR code to view your invoice on another device.
//         </p>
//       </div>

//       {/* Footer Section */}
//       <div style={{ textAlign: "center", marginTop: "20px", paddingTop: "10px", borderTop: "1px solid #ddd" }}>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>Thank you for shopping with us!</p>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//           For any inquiries, please contact us at manngandhi1784@gmail.com or call 9875053291.
//         </p>
//       </div>

//       {/* Print/Download Button */}
//       <button
//         style={{
//           display: "block",
//           width: "100%",
//           padding: "10px",
//           backgroundColor: "#007bff",
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           fontSize: "16px",
//           cursor: "pointer",
//           textAlign: "center",
//           marginTop: "20px",
//         }}
//         onClick={() => window.print()}
//       >
//         Download 
//       </button>

//       {/* Send Invoice via Email Button */}
//       <button
//         style={{
//           display: "block",
//           width: "100%",
//           padding: "10px",
//           backgroundColor: "#28a745", // Green color for email button
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           fontSize: "16px",
//           cursor: "pointer",
//           textAlign: "center",
//           marginTop: "10px",
//         }}
//         onClick={sendInvoiceEmail}
//         disabled={isSending} // Disable button while sending
//       >
//         {isSending ? "Sending..." : "Send Invoice to Email"} <FaEnvelope />
//       </button>
//     </div>
//   );
// }

// export default Invoice;


// import { useLocation, useNavigate } from "react-router";
// import React, { useState } from "react";
// import { FaHome, FaEnvelope } from "react-icons/fa";
// import QRCode from "react-qr-code";
// import emailjs from "@emailjs/browser";
// import { db } from "../firebase";
// import { doc, getDoc } from "firebase/firestore";

// function Invoice() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const orderDetails = location.state?.orderDetails;
//   const [isSending, setIsSending] = useState(false);

//   // If no order details are found, show an error message
//   if (!orderDetails) {
//     return <h2>No Invoice Found</h2>;
//   }

//   // Destructure order details
//   const { firstName, lastName, address, email, phone, paymentId, date, amount, items, paymentMethod } = orderDetails;

//   // Navigate back to the home page
//   const handleRemove = () => {
//     navigate("/home");
//   };

//   // Generate the invoice URL for the QR code
//   const invoiceUrl = `${window.location.origin}/invoice/${paymentId}`;

//   // Function to send the invoice via email
//   const sendInvoiceEmail = async () => {
//     if (!orderDetails) {
//       alert("Order details are not available. Please try again.");
//       return;
//     }

//     setIsSending(true);

//     try {
//       console.log("Fetching order with paymentId:", paymentId); // Debugging

//       // Fetch the latest order details from Firestore
//       const orderRef = doc(db, "orders", paymentId);
//       const orderSnap = await getDoc(orderRef);

//       if (!orderSnap.exists()) {
//         throw new Error(`Order not found in the database! Payment ID: ${paymentId}`);
//       }

//       const orderData = orderSnap.data();
//       console.log("Fetched order data:", orderData); // Debugging

//       // EmailJS configuration
//       const serviceId = "service_rj0o1y3"; // Replace with your EmailJS service ID
//       const templateId = "template_g1hw6xa"; // Replace with your EmailJS template ID
//       const userId = "JEFcr_CpOvBKSb_My"; // Replace with your EmailJS user ID

//       // Prepare email template parameters
//       const templateParams = {
//         customer_name: `${orderData.firstName} ${orderData.lastName}`,
//         customer_email: orderData.email,
//         order_id: orderData.paymentId,
//         order_date: new Date(orderData.date).toLocaleDateString(),
//         order_time: new Date(orderData.date).toLocaleTimeString(),
//         total_amount: `₹${orderData.amount.toFixed(2)}`,
//         payment_status: orderData.status === "Paid" ? "✅ Paid" : "⏳ Pending",
//         delivery_address: orderData.address,
//         order_status: "Processing",
//         items: orderData.items
//           .map(
//             (item) =>
//               `${item.name} (Quantity: ${item.quantity}, Price: ₹${item.discountedPrice || item.price})`
//           )
//           .join("\n"),
//       };

//       console.log("Sending email with params:", templateParams); // Debugging

//       // Send email using EmailJS
//       await emailjs.send(serviceId, templateId, templateParams, userId);

//       alert("Invoice sent successfully to your email!");
//     } catch (error) {
//       console.error("Failed to send email:", error);
//       alert(error.message || "Failed to send invoice. Please try again.");
//     } finally {
//       setIsSending(false);
//     }
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "800px",
//         margin: "20px auto",
//         padding: "20px",
//         border: "1px solid #ddd",
//         backgroundColor: "#fff",
//         boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
//         fontFamily: "Arial, sans-serif",
//         position: "relative",
//       }}
//     >
//       {/* Home Icon Button */}
//       <button
//         style={{
//           position: "absolute",
//           top: "10px",
//           right: "10px",
//           padding: "10px",
//           backgroundColor: "#007bff",
//           color: "#fff",
//           border: "none",
//           borderRadius: "50%",
//           fontSize: "16px",
//           cursor: "pointer",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           width: "40px",
//           height: "40px",
//           boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
//         }}
//         onClick={handleRemove}
//       >
//         <FaHome />
//       </button>

//       {/* Header Section */}
//       <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
//         <img
//           src="/ice/assets/images/logo.png"
//           alt="Vikas IceCream Shop Logo"
//           style={{ width: "100px", height: "100px", marginRight: "20px" }}
//         />
//         <div>
//           <h1 style={{ margin: "0", fontSize: "24px", color: "#333" }}>Vikas IceCream Shop</h1><br></br>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}><strong>Owner:</strong> Mann Gandhi</p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Shop Address:</strong> 123 Ice Cream Street, Ahmedabad, India
//           </p>
//           <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//             <strong>Email:</strong> manngandhi1784@gmail.com | Phone: 9875053291
//           </p>
//         </div>
//       </div>

//       <hr />

//       {/* Invoice Details Section */}
//       <div>
//         <h2 style={{ marginBottom: "10px", fontSize: "20px", color: "#333" }}>Invoice</h2>
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Number:</strong> {paymentId}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Invoice Date:</strong> {new Date(date).toLocaleDateString()}
//             </p>
//           </div>
//           <div>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Name:</strong> {firstName} {lastName}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Address:</strong> {address}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Email:</strong> {email}
//             </p>
//             <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//               <strong>Customer Phone:</strong> {phone}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Order Items Table */}
//       <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
//         <thead>
//           <tr>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Item
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Quantity
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Unit Price (₹)
//             </th>
//             <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//               Total Price (₹)
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((item, index) => (
//             <tr key={index}>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.name}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.quantity}</td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{item.discountedPrice || item.price}
//               </td>
//               <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                 ₹{(item.discountedPrice || item.price) * item.quantity}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Total Amount Section */}
//       <div style={{ textAlign: "right", marginBottom: "20px" }}>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Subtotal:</strong> ₹{(amount - amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>GST (12.5%):</strong> ₹{(amount * 0.125).toFixed(2)}
//         </p>
//         <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
//           <strong>Total Amount:</strong> ₹{amount.toFixed(2)}
//         </p>
//       </div>

//       {/* QR Code Section */}
//       <div style={{ textAlign: "center", margin: "20px 0" }}>
//         <h3 style={{ marginBottom: "10px", fontSize: "18px", color: "#333" }}>Scan to View Invoice</h3>
//         <div style={{ display: "inline-block", padding: "10px", border: "1px solid #ddd", borderRadius: "5px" }}>
//           <QRCode value={invoiceUrl} size={128} />
//         </div>
//         <p style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
//           Scan this QR code to view your invoice on another device.
//         </p>
//       </div>

//       {/* Footer Section */}
//       <div style={{ textAlign: "center", marginTop: "20px", paddingTop: "10px", borderTop: "1px solid #ddd" }}>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>Thank you for shopping with us!</p>
//         <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
//           For any inquiries, please contact us at manngandhi1784@gmail.com or call 9875053291.
//         </p>
//       </div>

//       {/* Print/Download Button */}
//       <button
//         style={{
//           display: "block",
//           width: "100%",
//           padding: "10px",
//           backgroundColor: "#007bff",
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           fontSize: "16px",
//           cursor: "pointer",
//           textAlign: "center",
//           marginTop: "20px",
//         }}
//         onClick={() => window.print()}
//       >
//         Download 
//       </button>

//       {/* Send Invoice via Email Button */}
//       <button
//         style={{
//           display: "block",
//           width: "100%",
//           padding: "10px",
//           backgroundColor: paymentMethod === "Razorpay" ? "#6c757d" : "#28a745", // Change color if disabled
//           color: "#fff",
//           border: "none",
//           borderRadius: "5px",
//           fontSize: "16px",
//           cursor: paymentMethod === "Razorpay" ? "not-allowed" : "pointer", // Change cursor if disabled
//           textAlign: "center",
//           marginTop: "10px",
//         }}
//         onClick={sendInvoiceEmail}
//         disabled={isSending || paymentMethod === "Razorpay"} // Disable if payment is via Razorpay
//       >
//         {isSending ? "Sending..." : "Send Invoice to Email"} <FaEnvelope />
//       </button>
//     </div>
//   );
// }

// export default Invoice;

import { useLocation, useNavigate } from "react-router";
import React, { useState, useEffect } from "react";
import { FaHome, FaEnvelope } from "react-icons/fa";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import axios from "axios"; // For sending SMS via Twilio

function Invoice() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderDetails = location.state?.orderDetails;
  const [isSending, setIsSending] = useState(false);
  const [isSmsSent, setIsSmsSent] = useState(false); // Track if SMS has been sent

  // If no order details are found, show an error message
  if (!orderDetails) {
    return <h2>No Invoice Found</h2>;
  }

  // Destructure order details
  const { firstName, lastName, address, email, phone, paymentId, date, amount, items, paymentMethod } = orderDetails;

  // Navigate back to the home page
  const handleRemove = () => {
    navigate("/home");
  };

  // Generate the invoice URL for the QR code
  const invoiceUrl = `${window.location.origin}/invoice/${paymentId}`;

  // Function to send SMS using Twilio
  const sendThankYouSMS = async () => {
    if (isSmsSent) return; // Prevent sending SMS multiple times

    const accountSid = import.meta.env.VITE_TWILIO_ACCOUNT_SID;
    const authToken = import.meta.env.VITE_TWILIO_AUTH_TOKEN;
    const twilioPhoneNumber = import.meta.env.VITE_TWILIO_PHONE_NUMBER;
    const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;

    const customerName = `${firstName} ${lastName}`;
    const smsBody = `🍦 Thank You for Your Order, ${customerName}! 🎉\n\nYour order at Vikas Ice Cream Shop has been successfully placed! ✅\n\nThank you! `;

    const formData = new URLSearchParams();
    formData.append("To", `+91${phone.replace(/^\+91/, "")}`);
    formData.append("From", twilioPhoneNumber);
    formData.append("Body", smsBody);

    try {
      const response = await axios.post(url, formData, {
        auth: {
          username: accountSid,
          password: authToken,
        },
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      console.log("SMS sent successfully:", response.data);
      setIsSmsSent(true); // Mark SMS as sent
    } catch (error) {
      console.error("Failed to send SMS:", error);
    }
  };

  // Send SMS when the component mounts
  useEffect(() => {
    if (!isSmsSent) {
      sendThankYouSMS();
    }
  }, [isSmsSent]);

  // Function to send the invoice via email
  const sendInvoiceEmail = async () => {
    if (!orderDetails) {
      alert("Order details are not available. Please try again.");
      return;
    }

    setIsSending(true);

    try {
      console.log("Fetching order with paymentId:", paymentId); // Debugging

      // Fetch the latest order details from Firestore
      const orderRef = doc(db, "orders", paymentId);
      const orderSnap = await getDoc(orderRef);

      if (!orderSnap.exists()) {
        throw new Error(`Order not found in the database! Payment ID: ${paymentId}`);
      }

      const orderData = orderSnap.data();
      console.log("Fetched order data:", orderData); // Debugging

      // EmailJS configuration
      const serviceId = "service_rj0o1y3"; // Replace with your EmailJS service ID
      const templateId = "template_g1hw6xa"; // Replace with your EmailJS template ID
      const userId = "JEFcr_CpOvBKSb_My"; // Replace with your EmailJS user ID

      // Prepare email template parameters
      const templateParams = {
        customer_name: `${orderData.firstName} ${orderData.lastName}`,
        customer_email: orderData.email,
        order_id: orderData.paymentId,
        order_date: new Date(orderData.date).toLocaleDateString(),
        order_time: new Date(orderData.date).toLocaleTimeString(),
        total_amount: `₹${orderData.amount.toFixed(2)}`,
        payment_status: orderData.status === "Paid" ? "✅ Paid" : "⏳ Pending",
        delivery_address: orderData.address,
        order_status: "Processing",
        items: orderData.items
          .map(
            (item) =>
              `${item.name} (Quantity: ${item.quantity}, Price: ₹${item.discountedPrice || item.price})`
          )
          .join("\n"),
      };

      console.log("Sending email with params:", templateParams); // Debugging

      // Send email using EmailJS
      await emailjs.send(serviceId, templateId, templateParams, userId);

      alert("Invoice sent successfully to your email!");
    } catch (error) {
      console.error("Failed to send email:", error);
      alert(error.message || "Failed to send invoice. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
        backgroundColor: "#fff",
        boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
        fontFamily: "Arial, sans-serif",
        position: "relative",
      }}
    >
      {/* Home Icon Button */}
      <button
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          padding: "10px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "50%",
          fontSize: "16px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "40px",
          height: "40px",
          boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
        }}
        onClick={handleRemove}
      >
        <FaHome />
      </button>

      {/* Header Section */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <img
          src="/ice/assets/images/logo.png"
          alt="Vikas IceCream Shop Logo"
          style={{ width: "100px", height: "100px", marginRight: "20px" }}
        />
        <div>
          <h1 style={{ margin: "0", fontSize: "24px", color: "#333" }}>Vikas IceCream Shop</h1><br></br>
          <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}><strong>Owner:</strong> Mann Gandhi</p>
          <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
            <strong>Shop Address:</strong> 123 Ice Cream Street, Ahmedabad, India
          </p>
          <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
            <strong>Email:</strong> manngandhi1784@gmail.com | Phone: 9875053291
          </p>
        </div>
      </div>

      <hr />

      {/* Invoice Details Section */}
      <div>
        <h2 style={{ marginBottom: "10px", fontSize: "20px", color: "#333" }}>Invoice</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
          <div>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
              <strong>Invoice Number:</strong> {paymentId}
            </p>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
              <strong>Invoice Date:</strong> {new Date(date).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
              <strong>Customer Name:</strong> {firstName} {lastName}
            </p>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
              <strong>Customer Address:</strong> {address}
            </p>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
              <strong>Customer Email:</strong> {email}
            </p>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
              <strong>Customer Phone:</strong> {phone}
            </p>
          </div>
        </div>
      </div>

      {/* Order Items Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
        <thead>
          <tr>
            <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
              Item
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
              Quantity
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
              Unit Price (₹)
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
              Total Price (₹)
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.name}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.quantity}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
                ₹{item.discountedPrice || item.price}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
                ₹{(item.discountedPrice || item.price) * item.quantity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total Amount Section */}
      <div style={{ textAlign: "right", marginBottom: "20px" }}>
        <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
          <strong>Subtotal:</strong> ₹{(amount - amount * 0.125).toFixed(2)}
        </p>
        <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
          <strong>GST (12.5%):</strong> ₹{(amount * 0.125).toFixed(2)}
        </p>
        <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
          <strong>Total Amount:</strong> ₹{amount.toFixed(2)}
        </p>
      </div>

      {/* QR Code Section */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <h3 style={{ marginBottom: "10px", fontSize: "18px", color: "#333" }}>Scan to View Invoice</h3>
        <div style={{ display: "inline-block", padding: "10px", border: "1px solid #ddd", borderRadius: "5px" }}>
          <QRCode value={invoiceUrl} size={128} />
        </div>
        <p style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
          Scan this QR code to view your invoice on another device.
        </p>
      </div>

      {/* Footer Section */}
      <div style={{ textAlign: "center", marginTop: "20px", paddingTop: "10px", borderTop: "1px solid #ddd" }}>
        <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>Thank you for shopping with us!</p>
        <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
          For any inquiries, please contact us at manngandhi1784@gmail.com or call 9875053291.
        </p>
      </div>

      {/* Print/Download Button */}
      <button
        style={{
          display: "block",
          width: "100%",
          padding: "10px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          fontSize: "16px",
          cursor: "pointer",
          textAlign: "center",
          marginTop: "20px",
        }}
        onClick={() => window.print()}
      >
        Download 
      </button>

      {/* Send Invoice via Email Button */}
      <button
        style={{
          display: "block",
          width: "100%",
          padding: "10px",
          backgroundColor: paymentMethod === "Razorpay" ? "#6c757d" : "#28a745", // Change color if disabled
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          fontSize: "16px",
          cursor: paymentMethod === "Razorpay" ? "not-allowed" : "pointer", // Change cursor if disabled
          textAlign: "center",
          marginTop: "10px",
        }}
        onClick={sendInvoiceEmail}
        disabled={isSending || paymentMethod === "Razorpay"} // Disable if payment is via Razorpay
      >
        {isSending ? "Sending..." : "Send Invoice to Email"} <FaEnvelope />
      </button>
    </div>
  );
}

export default Invoice;
