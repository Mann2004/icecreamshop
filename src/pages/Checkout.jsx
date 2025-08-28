


// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router";
// import Footer from "../component/Footer";
// import Header from "../component/Header";
// import Navbar from "../component/Navbar";
// import Pagetitle from "../component/Pagetitle";
// import Subscribe from "../component/Subscribe";
// import { useCartStore } from "../Store/cart";
// import { db } from "../firebase";
// import { doc, setDoc, updateDoc, getDoc } from "firebase/firestore";

// function Checkout() {
//   const cart = useCartStore((state) => state.cart || []);
//   const totalPrice = useCartStore((state) => state.totalPrice || 0);
//   const shippingCost = cart.length > 0 && totalPrice >= 100 ? 0 : cart.length > 0 ? 50 : 0;
//   const [couponCode, setCouponCode] = useState("");
//   const [isCouponApplied, setIsCouponApplied] = useState(false);
//   const [discount, setDiscount] = useState(0);
//   const [selectedPayment, setSelectedPayment] = useState("");
//   const [cardDetails, setCardDetails] = useState({ number: "", expiry: "", cvv: "" });
//   const [billingDetails, setBillingDetails] = useState({
//     firstName: "",
//     lastName: "",
//     address: "",
//     email: "",
//     phone: "",
//     country: "India",
//   });

//   const navigate = useNavigate();

//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src = "https://checkout.razorpay.com/v1/checkout.js";
//     script.async = true;
//     script.onload = () => console.log("Razorpay SDK Loaded");
//     document.body.appendChild(script);
//   }, []);

//   const GST_PERCENTAGE = 12.5;
//   const gstAmount = (totalPrice * GST_PERCENTAGE) / 100;
//   const totalWithGST = totalPrice + gstAmount;
//   const totalWithShipping = totalWithGST + shippingCost - discount;

//   const applyCoupon = () => {
//     if (couponCode === "SWAYAMANN" && !isCouponApplied) {
//       setIsCouponApplied(true);
//       setDiscount(totalPrice * 0.05);
//     } else {
//       alert(isCouponApplied ? "Coupon already applied!" : "Invalid Coupon Code");
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBillingDetails((prev) => ({ ...prev, [name]: value.trim() }));
//   };

//   const handleCardInputChange = (e) => {
//     const { name, value } = e.target;
//     setCardDetails((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleRazorpayPayment = async () => {
//     if (typeof window.Razorpay === "undefined") {
//       alert("Razorpay SDK failed to load. Please refresh the page and try again.");
//       return;
//     }

//     const orderId = `order_${Date.now()}`;

//     const options = {
//       key: import.meta.env.VITE_RAZORPAY_KEY,
//       amount: Math.round(totalWithShipping * 100),
//       currency: "INR",
//       name: "Vikas IceCream Shop",
//       description: "Order Payment",
//       image: "/ice/assets/images/logo.png",
//       handler: async function (response) {
//         const orderDetails = {
//           ...billingDetails,
//           date: new Date().toISOString(),
//           amount: totalWithShipping,
//           status: "Paid",
//           paymentId: response.razorpay_payment_id,
//           items: cart,
//         };

//         try {
//           // Update product quantities in the database
//           for (const product of cart) {
//             const productRef = doc(db, "products1", product.id);
//             const productDoc = await getDoc(productRef);

//             if (productDoc.exists()) {
//               const currentQty = productDoc.data().qty;
//               const newQty = currentQty - product.quantity;

//               await updateDoc(productRef, {
//                 qty: newQty <= 0 ? 0 : newQty,
//               });
//             }
//           }

//           // Save order details to the database
//           await setDoc(doc(db, "orders", orderId), orderDetails);
//           alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);

//           // Redirect to invoicepaid page with order details
//           navigate(`/invoicepaid/${orderId}`, { state: { orderDetails } });
//         } catch (error) {
//           console.error("Error processing payment:", error);
//           alert("Payment was successful but there was an error saving your order. Please contact support.");
//         }
//       },
//       prefill: {
//         name: billingDetails.firstName + " " + billingDetails.lastName,
//         email: billingDetails.email,
//         contact: billingDetails.phone,
//       },
//       theme: { color: "#3399cc" },
//       modal: {
//         ondismiss: function() {
//           alert("Payment was cancelled. Your order was not placed.");
//         }
//       }
//     };

//     const razorpay = new window.Razorpay(options);
//     razorpay.open();
//   };

//   const handlePlaceOrder = async () => {
//     if (
//       !billingDetails.firstName ||
//       !billingDetails.lastName ||
//       !billingDetails.address ||
//       !billingDetails.email ||
//       !billingDetails.phone
//     ) {
//       alert("Please fill in all billing details.");
//       return;
//     }

//     if (!selectedPayment) {
//       alert("Please select a payment method.");
//       return;
//     }

//     if (selectedPayment === "razorpay") {
//       handleRazorpayPayment();
//     } else {
//       const orderId = `order_${Date.now()}`;
//       const orderDetails = {
//         ...billingDetails,
//         date: new Date().toISOString(),
//         amount: totalWithShipping,
//         status: selectedPayment === "cod" ? "Pending" : "Paid",
//         paymentId: orderId,
//         items: cart,
//       };

//       try {
//         // Update product quantities for COD or other non-Razorpay payments
//         for (const product of cart) {
//           const productRef = doc(db, "products1", product.id);
//           const productDoc = await getDoc(productRef);

//           if (productDoc.exists()) {
//             const currentQty = productDoc.data().qty;
//             const newQty = currentQty - product.quantity;

//             await updateDoc(productRef, {
//               qty: newQty <= 0 ? 0 : newQty,
//             });
//           }
//         }

//         // Save order details to the database
//         await setDoc(doc(db, "orders", orderId), orderDetails);

//         if (selectedPayment === "cod") {
//           alert("Order Placed Successfully! You'll pay on delivery.");
//           navigate(`/invoice/${orderId}`, { state: { orderDetails } });
//         } else {
//           alert("Order Placed Successfully!");
//           navigate(`/invoicepaid/${orderId}`, { state: { orderDetails } });
//         }
//       } catch (error) {
//         console.error("Error placing order: ", error);
//         alert("An error occurred while placing the order. Please try again.");
//       }
//     }
//   };

//   return (
//     <>
//       <Header />
//       <Navbar />
//       <Pagetitle title={"Checkout"} />
//       <section className="checkout-area ptb-70">
//         <div className="container">
//           <form>
//             <div className="row">
//               {/* Billing Details */}
//               <div className="col-lg-6 col-md-12">
//                 <div className="billing-details">
//                   <h2 className="title">Billing Details</h2> &nbsp; &nbsp;
//                   <div className="row">
//                     <div className="col-lg-12">
//                       <div className="form-group">
//                         <label>Country <span className="required">*</span></label>
//                         <select className="form-control" name="country" value={billingDetails.country} onChange={handleInputChange}>
//                           <option>India</option>
//                           <option>USA</option>
//                           <option>UK</option>
//                           <option>Australia</option>
//                         </select>
//                       </div>
//                     </div>
//                     <div className="col-lg-6">
//                       <div className="form-group">
//                         <label>First Name <span className="required">*</span></label>
//                         <input type="text" className="form-control" name="firstName" value={billingDetails.firstName} onChange={handleInputChange} />
//                       </div>
//                     </div>
//                     <div className="col-lg-6">
//                       <div className="form-group">
//                         <label>Last Name <span className="required">*</span></label>
//                         <input type="text" className="form-control" name="lastName" value={billingDetails.lastName} onChange={handleInputChange} />
//                       </div>
//                     </div>
//                     <div className="col-lg-12">
//                       <div className="form-group">
//                         <label>Address <span className="required">*</span></label>
//                         <input type="text" className="form-control" name="address" value={billingDetails.address} onChange={handleInputChange} />
//                       </div>
//                     </div>
//                     <div className="col-lg-6">
//                       <div className="form-group">
//                         <label>Email Address <span className="required">*</span></label>
//                         <input type="email" className="form-control" name="email" value={billingDetails.email} onChange={handleInputChange} />
//                       </div>
//                     </div>
//                     <div className="col-lg-6">
//                       <div className="form-group">
//                         <label>Phone <span className="required">*</span></label>
//                         <input type="text" className="form-control" name="phone" value={billingDetails.phone} onChange={handleInputChange} />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Order Summary & Payment */}
//               <div className="col-lg-6 col-md-12">
//                 <div className="order-details">
//                   <h2 className="title" > Order Summary</h2>
//                   <div className="order-table table-responsive">
//                     <table className="table table-bordered">
//                       <tbody>
//                         {cart.map((product) => (
//                           <tr key={product.id}>
//                             <td>{product.name} × {product.quantity}</td>
//                             <td>₹{((product.discountedPrice || product.price) * product.quantity).toFixed(2)}</td>
//                           </tr>
//                         ))}
//                         <tr><td>Subtotal</td><td>₹{totalPrice.toFixed(2)}</td></tr>
//                         <tr><td>GST (12.5%)</td><td>₹{gstAmount.toFixed(2)}</td></tr>
//                         <tr><td>Shipping</td><td>₹{shippingCost.toFixed(2)}</td></tr>
//                         {isCouponApplied && <tr><td>Discount (5%)</td><td>- ₹{discount.toFixed(2)}</td></tr>}
//                         <tr><td><b>Total</b></td><td><b>₹{totalWithShipping.toFixed(2)}</b></td></tr>
//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Coupon Section */}
//                   <div className="apply-coupon">
//                     <h3>Apply Coupon</h3>
//                     <div className="input-group">
//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Enter Coupon Code"
//                         value={couponCode}
//                         onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
//                       />
//                       <button className="default-btn btn-two" type="button" onClick={applyCoupon}>
//                         Apply Coupon
//                       </button>
//                     </div>
//                   </div>

//                   {/* Payment Options */}
//                   <div className="payment-options mt-4">
//                     <h3>Payment Method</h3>
//                     <select className="form-control" value={selectedPayment} onChange={(e) => setSelectedPayment(e.target.value)}>
//                       <option value="">Select Payment Method</option>
//                       <option value="cod">Cash on Delivery</option>
//                       <option value="card">Debit / Credit Card</option>
//                       <option value="razorpay">Razorpay</option>
//                     </select>

//                     {selectedPayment === "card" && (
//                       <div className="card-details mt-3">
//                         <h3>Enter Card Details</h3>
//                         <input type="text" name="number" maxLength="16" placeholder="Card Number" className="form-control" onChange={handleCardInputChange} />
//                         <input type="text" name="expiry" placeholder="Expiry Date (MM/YY)" className="form-control mt-2" onChange={handleCardInputChange} />
//                         <input type="text" name="cvv" maxLength="3" placeholder="CVV" className="form-control mt-2" onChange={handleCardInputChange} />
//                       </div>
//                     )}
//                   </div>

//                   <button className="default-btn mt-3" type="button" onClick={handlePlaceOrder}>
//                     Place Order
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </form>
//         </div>
//       </section>
//       <Subscribe />
//       <Footer />
//     </>
//   );
// }

// export default Checkout;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
import Pagetitle from "../component/Pagetitle";
import Subscribe from "../component/Subscribe";
import { useCartStore } from "../Store/cart";
import { db } from "../firebase";
import { doc, setDoc, updateDoc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
import { getAuth } from "firebase/auth";

function Checkout() {
  const auth = getAuth();
  const user = auth.currentUser;
  
  const cart = useCartStore((state) => state.cart || []);
  const totalPrice = useCartStore((state) => state.totalPrice || 0);
  const shippingCost = cart.length > 0 && totalPrice >= 100 ? 0 : cart.length > 0 ? 50 : 0;
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponData, setCouponData] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState("");
  const [cardDetails, setCardDetails] = useState({ number: "", expiry: "", cvv: "" });
  const [billingDetails, setBillingDetails] = useState({
    firstName: "",
    lastName: "",
    address: "",
    email: user?.email || "",
    phone: "",
    country: "India",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => console.log("Razorpay SDK Loaded");
    document.body.appendChild(script);

    if (user?.email && !billingDetails.email) {
      setBillingDetails(prev => ({ ...prev, email: user.email }));
    }
  }, [user]);

  const GST_PERCENTAGE = 12.5;
  const gstAmount = (totalPrice * GST_PERCENTAGE) / 100;
  const totalWithGST = totalPrice + gstAmount;
  const totalWithShipping = totalWithGST + shippingCost - discount;

  const applyCoupon = async () => {
    if (!couponCode) {
      setCouponError("Please enter a coupon code");
      return;
    }

    try {
      const couponsRef = collection(db, "coupons");
      const q = query(couponsRef, where("code", "==", couponCode.toUpperCase()));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setCouponError("Invalid coupon code");
        return;
      }

      const couponDoc = querySnapshot.docs[0];
      const couponData = couponDoc.data();
      const currentDate = new Date();
      const validFrom = new Date(couponData.validFrom);
      const validUntil = new Date(couponData.validUntil);

      if (currentDate < validFrom) {
        setCouponError(`Coupon is not valid yet. Valid from ${validFrom.toLocaleDateString()}`);
        return;
      }

      if (currentDate > validUntil) {
        setCouponError(`Coupon has expired. Was valid until ${validUntil.toLocaleDateString()}`);
        return;
      }

      if (couponData.minPurchase && totalPrice < couponData.minPurchase) {
        setCouponError(`Minimum purchase of ₹${couponData.minPurchase} required for this coupon`);
        return;
      }

      if (!couponData.isActive) {
        setCouponError("This coupon is no longer active");
        return;
      }

      let calculatedDiscount = 0;
      if (couponData.discountType === "percentage") {
        calculatedDiscount = (totalPrice * couponData.discount) / 100;
      } else {
        calculatedDiscount = couponData.discount;
      }

      setIsCouponApplied(true);
      setDiscount(calculatedDiscount);
      setCouponData(couponData);
      setCouponError("");
      alert(`Coupon applied successfully! You saved ₹${calculatedDiscount.toFixed(2)}`);

    } catch (error) {
      console.error("Error applying coupon:", error);
      setCouponError("Failed to apply coupon. Please try again.");
    }
  };

  const removeCoupon = () => {
    setIsCouponApplied(false);
    setDiscount(0);
    setCouponCode("");
    setCouponError("");
    setCouponData(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBillingDetails((prev) => ({ ...prev, [name]: value.trim() }));
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleRazorpayPayment = async () => {
    if (typeof window.Razorpay === "undefined") {
      alert("Razorpay SDK failed to load. Please refresh the page and try again.");
      return;
    }

    const orderId = `order_${Date.now()}`;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: Math.round(totalWithShipping * 100),
      currency: "INR",
      name: "Vikas IceCream Shop",
      description: "Order Payment",
      image: "/ice/assets/images/logo.png",
      handler: async function (response) {
        const orderDetails = {
          ...billingDetails,
          date: new Date().toISOString(),
          amount: totalWithShipping,
          status: "Paid",
          paymentId: response.razorpay_payment_id,
          items: cart,
          userId: user?.uid || null,
          couponCode: isCouponApplied ? couponCode : null,
          discountApplied: isCouponApplied ? discount : 0
        };

        try {
          for (const product of cart) {
            const productRef = doc(db, "products1", product.id);
            const productDoc = await getDoc(productRef);

            if (productDoc.exists()) {
              const currentQty = productDoc.data().qty;
              const newQty = currentQty - product.quantity;

              await updateDoc(productRef, {
                qty: newQty <= 0 ? 0 : newQty,
              });
            }
          }

          await setDoc(doc(db, "orders", orderId), orderDetails);
          
          if (isCouponApplied) {
            const couponsRef = collection(db, "coupons");
            const q = query(couponsRef, where("code", "==", couponCode.toUpperCase()));
            const querySnapshot = await getDocs(q);
            
            if (!querySnapshot.empty) {
              const couponDoc = querySnapshot.docs[0];
              await updateDoc(couponDoc.ref, {
                usedCount: (couponDoc.data().usedCount || 0) + 1
              });
            }
          }

          alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
          navigate(`/invoicepaid/${orderId}`, { state: { orderDetails } });
        } catch (error) {
          console.error("Error processing payment:", error);
          alert("Payment was successful but there was an error saving your order. Please contact support.");
        }
      },
      prefill: {
        name: billingDetails.firstName + " " + billingDetails.lastName,
        email: billingDetails.email,
        contact: billingDetails.phone,
      },
      theme: { color: "#3399cc" },
      modal: {
        ondismiss: function() {
          alert("Payment was cancelled. Your order was not placed.");
        }
      }
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  const handlePlaceOrder = async () => {
    if (
      !billingDetails.firstName ||
      !billingDetails.lastName ||
      !billingDetails.address ||
      !billingDetails.email ||
      !billingDetails.phone
    ) {
      alert("Please fill in all billing details.");
      return;
    }

    if (!selectedPayment) {
      alert("Please select a payment method.");
      return;
    }

    if (selectedPayment === "razorpay") {
      handleRazorpayPayment();
    } else {
      const orderId = `order_${Date.now()}`;
      const orderDetails = {
        ...billingDetails,
        date: new Date().toISOString(),
        amount: totalWithShipping,
        status: selectedPayment === "cod" ? "Pending" : "Paid",
        paymentId: orderId,
        items: cart,
        userId: user?.uid || null,
        couponCode: isCouponApplied ? couponCode : null,
        discountApplied: isCouponApplied ? discount : 0
      };

      try {
        for (const product of cart) {
          const productRef = doc(db, "products1", product.id);
          const productDoc = await getDoc(productRef);

          if (productDoc.exists()) {
            const currentQty = productDoc.data().qty;
            const newQty = currentQty - product.quantity;

            await updateDoc(productRef, {
              qty: newQty <= 0 ? 0 : newQty,
            });
          }
        }

        await setDoc(doc(db, "orders", orderId), orderDetails);

        if (isCouponApplied) {
          const couponsRef = collection(db, "coupons");
          const q = query(couponsRef, where("code", "==", couponCode.toUpperCase()));
          const querySnapshot = await getDocs(q);
          
          if (!querySnapshot.empty) {
            const couponDoc = querySnapshot.docs[0];
            await updateDoc(couponDoc.ref, {
              usedCount: (couponDoc.data().usedCount || 0) + 1
            });
          }
        }

        if (selectedPayment === "cod") {
          alert("Order Placed Successfully! You'll pay on delivery.");
          navigate(`/invoice/${orderId}`, { state: { orderDetails } });
        } else {
          alert("Order Placed Successfully!");
          navigate(`/invoicepaid/${orderId}`, { state: { orderDetails } });
        }
      } catch (error) {
        console.error("Error placing order: ", error);
        alert("An error occurred while placing the order. Please try again.");
      }
    }
  };

  return (
    <>
      <Header />
      <Navbar />
      <Pagetitle title={"Checkout"} />
      <section className="checkout-area ptb-70">
        <div className="container">
          <form>
            <div className="row">
              <div className="col-lg-6 col-md-12">
                <div className="billing-details">
                  <h2 className="title">Billing Details</h2> &nbsp; &nbsp;
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="form-group">
                        <label>Country <span className="required">*</span></label>
                        <select className="form-control" name="country" value={billingDetails.country} onChange={handleInputChange}>
                          <option>India</option>
                          <option>USA</option>
                          <option>UK</option>
                          <option>Australia</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label>First Name <span className="required">*</span></label>
                        <input type="text" className="form-control" name="firstName" value={billingDetails.firstName} onChange={handleInputChange} />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label>Last Name <span className="required">*</span></label>
                        <input type="text" className="form-control" name="lastName" value={billingDetails.lastName} onChange={handleInputChange} />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form-group">
                        <label>Address <span className="required">*</span></label>
                        <input type="text" className="form-control" name="address" value={billingDetails.address} onChange={handleInputChange} />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label>Email Address <span className="required">*</span></label>
                        <input 
                          type="email" 
                          className="form-control" 
                          name="email" 
                          value={billingDetails.email} 
                          onChange={handleInputChange} 
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label>Phone <span className="required">*</span></label>
                        <input type="text" className="form-control" name="phone" value={billingDetails.phone} onChange={handleInputChange} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 col-md-12">
                <div className="order-details">
                  <h2 className="title" > Order Summary</h2>
                  <div className="order-table table-responsive">
                    <table className="table table-bordered">
                      <tbody>
                        {cart.map((product) => (
                          <tr key={product.id}>
                            <td>{product.name} × {product.quantity}</td>
                            <td>₹{((product.discountedPrice || product.price) * product.quantity).toFixed(2)}</td>
                          </tr>
                        ))}
                        <tr><td>Subtotal</td><td>₹{totalPrice.toFixed(2)}</td></tr>
                        <tr><td>GST (12.5%)</td><td>₹{gstAmount.toFixed(2)}</td></tr>
                        <tr>
                          <td>Shipping</td>
                          <td>
                            {shippingCost === 0 ? (
                              <span className="text-success fw-bold">FREE</span>
                            ) : (
                              `₹${shippingCost.toFixed(2)}`
                            )}
                          </td>
                        </tr>
                        {isCouponApplied && (
                          <>
                            <tr>
                              <td>Discount ({couponData.discount}% Off)</td>
                              <td>- ₹{discount.toFixed(2)}</td>
                            </tr>
                           
                          </>
                        )}
                        <tr><td><b>Total</b></td><td><b>₹{totalWithShipping.toFixed(2)}</b></td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="apply-coupon">
                    <h3>Apply Coupon</h3>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Coupon Code"
                        value={couponCode}
                        onChange={(e) => {
                          setCouponCode(e.target.value.toUpperCase());
                          setCouponError("");
                        }}
                        disabled={isCouponApplied}
                      />
                      {isCouponApplied ? (
                        <button 
                          className="default-btn btn-two" 
                          type="button" 
                          onClick={removeCoupon}
                        >
                          Remove
                        </button>
                      ) : (
                        <button 
                          className="default-btn btn-two" 
                          type="button" 
                          onClick={applyCoupon}
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    {couponError && <div className="text-danger mt-2">{couponError}</div>}
                  </div>

                  <div className="payment-options mt-4">
                    <h3>Payment Method</h3>
                    <select className="form-control" value={selectedPayment} onChange={(e) => setSelectedPayment(e.target.value)}>
                      <option value="">Select Payment Method</option>
                      <option value="cod">Cash on Delivery</option>
                      <option value="card">Debit / Credit Card</option>
                      <option value="razorpay">Razorpay</option>
                    </select>

                    {selectedPayment === "card" && (
                      <div className="card-details mt-3">
                        <h3>Enter Card Details</h3>
                        <input type="text" name="number" maxLength="16" placeholder="Card Number" className="form-control" onChange={handleCardInputChange} />
                        <input type="text" name="expiry" placeholder="Expiry Date (MM/YY)" className="form-control mt-2" onChange={handleCardInputChange} />
                        <input type="text" name="cvv" maxLength="3" placeholder="CVV" className="form-control mt-2" onChange={handleCardInputChange} />
                      </div>
                    )}
                  </div>

                  <button 
                    className="place-order-btn mt-4" 
                    type="button" 
                    onClick={handlePlaceOrder}
                  >
                    <span className="btn-text">Place Order</span>
                    <span className="btn-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 16 16 12 12 8"></polyline>
                        <line x1="8" y1="12" x2="16" y2="12"></line>
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
      <Subscribe />
      <Footer />

      <style jsx>{`
        .place-order-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 24px;
          background-color: #c3352b;
          color: white;
          border: none;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          width: 100%;
        }
        
        .place-order-btn:hover {
          background-color: #c3352b;
          transform: translateY(-2px);
          box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
        }
        
        .place-order-btn:active {
          transform: translateY(0);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .btn-text {
          margin-right: 10px;
        }
        
        .btn-icon {
          display: flex;
          align-items: center;
        }
        
        .text-success {
          color: #28a745;
        }
        
        .fw-bold {
          font-weight: bold;
        }
      `}</style>
    </>
  );
}

export default Checkout;