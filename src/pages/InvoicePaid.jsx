// import { useLocation, useNavigate } from "react-router";
// import React, { useState } from "react";
// import { FaHome, FaEnvelope } from "react-icons/fa";
// import QRCode from "react-qr-code";
// import emailjs from "@emailjs/browser";
// import { db } from "../firebase";
// import { doc, getDoc } from "firebase/firestore";

// function InvoicePaid() {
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
      
//     </div>
//   );
// }

// export default InvoicePaid;

// import { useLocation, useNavigate } from "react-router";
// import React, { useState } from "react";
// import { FaHome, FaEnvelope } from "react-icons/fa";
// import QRCode from "react-qr-code";
// import emailjs from "@emailjs/browser";
// import { db } from "../firebase";
// import { doc, getDoc } from "firebase/firestore";

// function InvoicePaid() {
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
//               `${item.name} (Quantity: ${item.quantity}, Price: ₹${item.discountedPrice || item.price})
//           `)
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
//       {/* Paid Stamp */}
//       <img
//         src="/public/ice/assets/images/paid.jpg"
//         alt="Paid Stamp"
//         style={{
//           position: "absolute",
//           top: "50px",
//           right: "50px",
//           opacity: 0.6,
//           transform: "rotate(-15deg)",
//           zIndex: 1,
//           width: "150px",
//           height: "150px",
//         }}
//       />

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
//           zIndex: 2,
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
      
//     </div>
//   );
// }

// export default InvoicePaid;


// import { useLocation, useNavigate } from "react-router";
// import React, { useState } from "react";
// import { FaHome, FaEnvelope } from "react-icons/fa";
// import QRCode from "react-qr-code";
// import emailjs from "@emailjs/browser";
// import { db } from "../firebase";
// import { doc, getDoc } from "firebase/firestore";

// function InvoicePaid() {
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
//               `${item.name} (Quantity: ${item.quantity}, Price: ₹${item.discountedPrice || item.price})
//           `)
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
//           zIndex: 2,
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
//       <div style={{ position: "relative", marginBottom: "20px" }}>
//         {/* Paid Stamp Overlay */}
    

//         {/* Table */}
//         <table
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             position: "relative",
//             zIndex: 2, // Ensure the table content is above the stamp
//           }}
//         >
//           <thead>
//             <tr>
//               <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//                 Item
//               </th>
//               <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//                 Quantity
//               </th>
//               <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//                 Unit Price (₹)
//               </th>
//               <th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left", backgroundColor: "#f5f5f5" }}>
//                 Total Price (₹)
//               </th>
//             </tr>
//             <img
//           src="/public/ice/assets/images/paid.jpg"
//           alt="Paid Stamp"
//           style={{
//             position: "absolute",
//             top: "50%",
//             left: "50%",
//             transform: "translate(-50%, -50%)",
//             opacity: 0.3, // Adjust opacity for better visibility
//             zIndex: 1, // Ensure the stamp is behind the table content
//             width: "400px", // Adjust size as needed
//             height: "300px", // Adjust size as needed
//           }}
//         />
//           </thead>
//           <tbody>
//             {items.map((item, index) => (
//               <tr key={index}>
//                 <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.name}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>{item.quantity}</td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                   ₹{item.discountedPrice || item.price}
//                 </td>
//                 <td style={{ padding: "10px", border: "1px solid #ddd", color: "#555" }}>
//                   ₹{(item.discountedPrice || item.price) * item.quantity}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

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

// export default InvoicePaid;


import { useLocation, useNavigate } from "react-router";
import React, { useState, useEffect } from "react";
import { FaHome, FaEnvelope, FaCopy, FaTimes } from "react-icons/fa";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import { db } from "../firebase";
import { doc, getDoc, collection, getDocs, query, where } from "firebase/firestore";
import axios from "axios";
import CanvasDraw from "react-canvas-draw";

function InvoicePaid() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderDetails = location.state?.orderDetails;
  const [isSending, setIsSending] = useState(false);
  const [isSmsSent, setIsSmsSent] = useState(false);
  const [coupon, setCoupon] = useState(null);
  const [isScratched, setIsScratched] = useState(false);
  const [loadingCoupon, setLoadingCoupon] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [showCouponModal, setShowCouponModal] = useState(false);

  useEffect(() => {
    const handleBeforePrint = () => setIsPrinting(true);
    const handleAfterPrint = () => setIsPrinting(false);

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);

    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  if (!orderDetails) {
    return <h2>No Invoice Found</h2>;
  }

  const { firstName, lastName, address, email, phone, paymentId, date, amount, items, paymentMethod } = orderDetails;

  const handleRemove = () => {
    navigate("/home");
  };

  const handlePrint = () => {
    setIsPrinting(true);
    window.print();
  };

  const invoiceUrl = `${window.location.origin}/invoice/${paymentId}`;

  const fetchRandomCoupon = async () => {
    setLoadingCoupon(true);
    try {
      const couponsRef = collection(db, "coupons");
      const q = query(couponsRef, where("validUntil", ">", new Date().toISOString()));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        console.log("No active coupons available");
        return null;
      }
      
      const coupons = [];
      querySnapshot.forEach((doc) => {
        coupons.push({ id: doc.id, ...doc.data() });
      });
      
      const randomCoupon = coupons[Math.floor(Math.random() * coupons.length)];
      setCoupon(randomCoupon);
      return randomCoupon;
    } catch (error) {
      console.error("Error fetching coupons:", error);
      return null;
    } finally {
      setLoadingCoupon(false);
    }
  };

  const handleScratchComplete = async () => {
    if (!isScratched) {
      setIsScratched(true);
      const coupon = await fetchRandomCoupon();
      if (coupon) {
        setShowCouponModal(true);
      }
    }
  };

  const closeCouponModal = () => {
    setShowCouponModal(false);
  };

  const sendThankYouSMS = async () => {
    if (isSmsSent) return;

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
      setIsSmsSent(true);
    } catch (error) {
      console.error("Failed to send SMS:", error);
    }
  };

  useEffect(() => {
    if (!isSmsSent) {
      sendThankYouSMS();
    }
  }, [isSmsSent]);

  const sendInvoiceEmail = async () => {
    if (!orderDetails) {
      alert("Order details are not available. Please try again.");
      return;
    }

    setIsSending(true);

    try {
      console.log("Fetching order with paymentId:", paymentId);

      const orderRef = doc(db, "orders", paymentId);
      const orderSnap = await getDoc(orderRef);

      if (!orderSnap.exists()) {
        throw new Error(`Order not found in the database! Payment ID: ${paymentId}`);
      }

      const orderData = orderSnap.data();
      console.log("Fetched order data:", orderData);

      const serviceId = "service_rj0o1y3";
      const templateId = "template_g1hw6xa";
      const userId = "JEFcr_CpOvBKSb_My";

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

      console.log("Sending email with params:", templateParams);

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
      {/* Coupon Modal */}
      {showCouponModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '16px',
            width: '90%',
            maxWidth: '500px',
            padding: '30px',
            position: 'relative',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            textAlign: 'center'
          }}>
            <button 
              onClick={closeCouponModal}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'transparent',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: '#7f8c8d'
              }}
            >
              <FaTimes />
            </button>

            {coupon ? (
              <>
                <div style={{
                  color: '#e67e22',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ marginRight: '10px' }}>🎉</span>
                  CONGRATULATIONS!
                  <span style={{ marginLeft: '10px' }}>🎉</span>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, #fff8f0, #fff)',
                  padding: '25px',
                  borderRadius: '12px',
                  marginBottom: '25px',
                  border: '2px dashed #e67e22',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Decorative elements */}
                  <div style={{
                    position: 'absolute',
                    top: '-50px',
                    right: '-50px',
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(230,126,34,0.1) 0%, rgba(230,126,34,0) 70%)',
                  }}></div>
                  
                  <div style={{
                    position: 'absolute',
                    bottom: '-30px',
                    left: '-30px',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(155,89,182,0.1) 0%, rgba(155,89,182,0) 70%)',
                  }}></div>

                  <p style={{
                    color: '#7f8c8d',
                    fontSize: '16px',
                    marginBottom: '15px'
                  }}>Your exclusive discount code:</p>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#f9f9f9',
                    padding: '15px',
                    borderRadius: '8px',
                    border: '1px solid #eee',
                    marginBottom: '20px'
                  }}>
                    <span style={{
                      color: '#e67e22',
                      fontWeight: 'bold',
                      fontSize: '22px',
                      letterSpacing: '2px'
                    }}>
                      {coupon.code}
                    </span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(coupon.code);
                        alert('Coupon code copied to clipboard!');
                      }}
                      style={{
                        background: '#e67e22',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '10px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      title="Copy to clipboard"
                    >
                      <FaCopy size={16} />
                    </button>
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '15px'
                  }}>
                    <div style={{ textAlign: 'left' }}>
                      <p style={{
                        color: '#7f8c8d',
                        fontSize: '14px',
                        margin: '0 0 5px 0'
                      }}>DISCOUNT</p>
                      <p style={{
                        color: '#27ae60',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        margin: '0'
                      }}>{coupon.discount}% OFF</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{
                        color: '#7f8c8d',
                        fontSize: '14px',
                        margin: '0 0 5px 0'
                      }}>VALID UNTIL</p>
                      <p style={{
                        color: '#2c3e50',
                        fontSize: '16px',
                        fontWeight: '600',
                        margin: '0'
                      }}>{new Date(coupon.validUntil).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                <p style={{
                  color: '#7f8c8d',
                  fontSize: '14px',
                  fontStyle: 'italic',
                  margin: '0'
                }}>
                  * Present this code during checkout to claim your discount
                </p>
              </>
            ) : (
              <div>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: '#f1f1f1',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px'
                }}>
                  <span style={{ fontSize: '36px' }}>😊</span>
                </div>
                <h3 style={{
                  color: '#2c3e50',
                  fontSize: '22px',
                  marginBottom: '15px'
                }}>No Coupon This Time</h3>
                <p style={{
                  color: '#7f8c8d',
                  fontSize: '16px',
                  lineHeight: '1.5',
                  marginBottom: '0'
                }}>
                  Check back later for exciting offers!<br />
                  Every purchase gives you a new chance to win.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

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
          zIndex: 2,
        }}
        onClick={handleRemove}
        className="no-print"
      >
        <FaHome />
      </button>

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
          <p style={{ margin: "5px 0", fontSize: "14px", color: "##555" }}>
            <strong>Email:</strong> manngandhi1784@gmail.com | Phone: 9875053291
          </p>
        </div>
      </div>

      <hr />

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

      <div style={{ position: "relative", marginBottom: "20px" }}>
        <img
          src="/public/ice/assets/images/paid.jpg"
          alt="Paid Stamp"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0.3,
            zIndex: 1,
            width: "400px",
            height: "300px",
          }}
        />

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            position: "relative",
            zIndex: 2,
          }}
        >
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
      </div>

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

      {!isPrinting && (
        <div style={{ textAlign: "center", margin: "30px 0" }}>
          <h3 style={{ color: "#2c3e50", marginBottom: "15px" }}>
            {isScratched ? "You've already revealed your coupon!" : "Scratch to Reveal Your Surprise!"}
          </h3>
          
          <div style={{ 
            position: "relative", 
            display: "inline-block",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            marginBottom: "15px"
          }}>
            <CanvasDraw
              brushRadius={15}
              lazyRadius={5}
              hideGrid
              canvasWidth={400}
              canvasHeight={150}
              disabled={isScratched}
              style={{ 
                backgroundImage: "url(/ice/assets/images/Scracthcoupon.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "10px",
                cursor: isScratched ? "not-allowed" : "pointer",
                opacity: isScratched ? 0.7 : 1
              }}
              onChange={handleScratchComplete}
            />
            
            {isScratched && !showCouponModal && (
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255,255,255,0.8)",
                borderRadius: "10px"
              }}>
                <p style={{
                  color: "#2c3e50",
                  fontWeight: "bold",
                  fontSize: "18px"
                }}>
                  {coupon ? "Coupon Revealed!" : "loading......"}
                </p>
              </div>
            )}
          </div>
          
          <p style={{ color: "#7f8c8d", fontSize: "14px", fontStyle: "italic" }}>
            Every purchase gives you a chance to win exciting discounts!
          </p>
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: "20px", paddingTop: "10px", borderTop: "1px solid #ddd" }}>
        <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>Thank you for shopping with us!</p>
        <p style={{ margin: "5px 0", fontSize: "14px", color: "#555" }}>
          For any inquiries, please contact us at manngandhi1784@gmail.com or call 9875053291.
        </p>
      </div>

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
        onClick={handlePrint}
        className="no-print"
      >
        Download 
      </button>

      <style>
        {`
          @media print {
            .no-print {
              display: none !important;
            }
            button {
              display: none !important;
            }
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes confettiFall {
            0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
          }
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
}

export default InvoicePaid;