
import { useEffect, useState } from "react";
import { doc, getDoc, collection, query, where, getDocs, addDoc, onSnapshot, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useParams } from "react-router";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
import Pagetitle from "../component/Pagetitle";
import Subscribe from "../component/Subscribe";
import Footer from "../component/Footer";
import { useCartStore } from "../Store/cart";
import emailjs from "@emailjs/browser";

function Shopdetails() {
  let addToCart = useCartStore((state) => state.addToCart);
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isOutOfStock, setIsOutOfStock] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [email, setEmail] = useState("");

  // Fetch product details and reviews
  useEffect(() => {
    const fetchProductDetails = async () => {
      const docRef = doc(db, "products1", productId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const productData = { id: docSnap.id, ...docSnap.data() };
        setProduct(productData);
        setIsOutOfStock(productData.qty === 0 || productData.status === "Out of Stock");
        fetchRelatedProducts(productData.brand);
        fetchReviews(productData.id);
      } else {
        console.log("No such product!");
      }
    };

    const fetchRelatedProducts = async (brand) => {
      if (!brand) return;
      const q = query(collection(db, "products1"), where("brand", "==", brand));
      const querySnapshot = await getDocs(q);
      const products = querySnapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((item) => item.id !== productId);
      setRelatedProducts(products);
    };

    const fetchReviews = async (productId) => {
      const reviewsRef = collection(db, "reviews");
      const q = query(reviewsRef, where("productId", "==", productId));
      const querySnapshot = await getDocs(q);
      const reviewsList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReviews(reviewsList);
    };

    fetchProductDetails();
  }, [productId]);

  // Handle adding a review
  const handleAddReview = async () => {
    if (!reviewText || rating === 0) {
      alert("Please provide a review and select a rating.");
      return;
    }

    try {
      const reviewData = {
        productId,
        rating,
        review: reviewText,
        date: new Date().toISOString(),
      };

      const reviewsRef = collection(db, "reviews");
      await addDoc(reviewsRef, reviewData);

      const q = query(reviewsRef, where("productId", "==", productId));
      const querySnapshot = await getDocs(q);
      const reviewsList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReviews(reviewsList);

      setRating(0);
      setReviewText("");
      alert("Review submitted successfully!");
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review.");
    }
  };

  // Handle "Notify Me" button click
  const handleNotifyMe = async () => {
    if (!email) {
      alert("Please enter a valid email address.");
      return;
    }

    try {
      const notificationsRef = collection(db, "notifications");
      await addDoc(notificationsRef, {
        productId,
        email,
        createdAt: new Date().toISOString(),
      });

      alert("You will be notified when the product is back in stock!");
      setEmail("");
      setShowEmailInput(false);
    } catch (error) {
      console.error("Error saving notification:", error);
      alert("Failed to save notification.");
    }
  };

  // Monitor product quantity changes
  useEffect(() => {
    const productRef = doc(db, "products1", productId);
    const unsubscribe = onSnapshot(productRef, (doc) => {
      const productData = doc.data();
      if (productData.qty > 0) {
        const notificationsRef = collection(db, "notifications");
        const q = query(notificationsRef, where("productId", "==", productId));
        getDocs(q).then((querySnapshot) => {
          querySnapshot.forEach((doc) => {
            const notification = doc.data();
            sendNotificationEmail(productData, notification.email); // Send email to the user
            deleteDoc(doc.ref); // Remove the notification after sending the email
          });
        });
      }
    });

    return () => unsubscribe();
  }, [productId]);

  // Send email notification using EmailJS
  const sendNotificationEmail = async (product, email) => {
    try {
      const templateParams = {
        to_email: email,
        product_name: product.name,
        product_link: window.location.href,
      };

      await emailjs.send(
        "service_ovap0j8", // Replace with your EmailJS service ID
        "template_mpbxrrj", // Replace with your EmailJS template ID
        templateParams,
        "qxBSY9oSbFIRBw2Wc" // Replace with your EmailJS user ID
      );

      console.log("Notification email sent successfully!");
    } catch (error) {
      console.error("Error sending notification email:", error);
    }
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, discountedPrice: product.discountedPrice, quantity: 1 });
  };

  return (
    <>
      <div>
        <Header />
        <Navbar />
        <Pagetitle title="Shopdetails" />
        <section className="products-details-area bg-fafafa ptb-70">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5 col-md-12">
                <div className="products-details-image">
                  <a href={product.image} className="popup-btn">
                    <img src={product.url} alt={product.name} />
                  </a>
                </div>
              </div>
              <div className="col-lg-7 col-md-12">
                <div className="products-details-desc">
                  <h2>{product.name}</h2>
                  <div className="price">
                    <h4>
                      <span className="new-price" style={{ color: "green" }}>₹{product.discountedPrice || product.price}</span>&nbsp;&nbsp;
                      {product.discountedPrice && <span className="old-price">₹{product.price}</span>}
                    </h4>
                  </div>
                  <div className="products-meta">
                    <h4>
                      <span style={{ fontWeight: "bold" }}>Brand: <span style={{ color: "green" }}>{product.brand}</span></span>
                      <span style={{ fontWeight: "bold" }}> Availability:{" "}
                        {product.qty === 0 ? (
                          <>
                            <span className="in-stock" style={{ color: "blue" }}>Out of Stock</span>
                          </>
                        ) : (
                          <span className="in-stock">{product.qty}</span>
                        )}
                      </span>&nbsp;&nbsp;
                      <span style={{ fontWeight: "bold" }}>Mfg Date: <span className="in-stock">{product.mfgDate}</span></span>
                      <span style={{ fontWeight: "bold" }}>Exp Date: <span className="in-stock">{product.expDate}</span></span>
                    </h4>
                  </div>
                  <div className="products-add-to-cart">
                    {isOutOfStock ? (
                      <>
                        <button type="button" className="default-btn" disabled style={{ cursor: "not-allowed", opacity: 0.7 }}>
                          Out of Stock
                        </button>
                        {!showEmailInput ? (
                          <button 
                            type="button" 
                            className="default-btn"
                            style={{ marginLeft: "10px", padding: "15px 15px", fontSize: "17px" }}
                            onClick={() => setShowEmailInput(true)}
                          >
                            Notify Me
                          </button>
                        ) : (
                          <div style={{ marginTop: "10px" }}>
                            <input
                              type="email"
                              placeholder="Enter your email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              style={{ padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
                            />
                            <button 
                              type="button" 
                              className="default-btn" 
                              style={{ marginLeft: "10px", padding: "5px 10px", fontSize: "14px" }}
                              onClick={handleNotifyMe}
                            >
                              Submit
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <button type="button" className="default-btn" onClick={handleAddToCart}>
                        <i className="bx bxs-cart-add" /> Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <div className="col-lg-12 col-md-12">
                <div className="products-details-tabs">
                  <ul className="nav nav-tabs" id="myTab" role="tablist">
                    <li className="nav-item">
                      <a className="nav-link active" id="description-tab" data-toggle="tab" href="#description" role="tab" aria-controls="description">Description</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" id="reviews-tab" data-toggle="tab" href="#reviews" role="tab" aria-controls="reviews">Reviews ({reviews.length})</a>
                    </li>
                  </ul>
                  <div className="tab-content" id="myTabContent">
                    <div className="tab-pane fade show active" id="description" role="tabpanel" style={{ textAlign: "center" }}>
                      <p><h4>{product.desc}</h4></p>
                    </div>
                    <div className="tab-pane fade" id="reviews" role="tabpanel">
                      <div className="products-reviews">
                        <h3>Products Rating</h3>
                        <div className="rating">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              className={`bx bxs-star ${star <= rating ? "checked" : ""}`}
                              onClick={() => setRating(star)}
                              style={{ cursor: "pointer", fontSize: "24px", color: star <= rating ? "#ffc107" : "#e4e5e9" }}
                            />
                          ))}
                        </div>
                        <div className="rating-count">
                          <span>{reviews.length} reviews</span>
                        </div>
                        <div className="review-form">
                          <textarea
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            placeholder="Write your review here..."
                            className="form-control"
                            style={{ borderRadius: "10px", padding: "10px", marginBottom: "10px" }}
                          />
                          <button
                            className="btn btn-primary mt-2"
                            onClick={handleAddReview}
                            style={{ borderRadius: "10px", padding: "10px 20px", fontSize: "16px" }}
                          >
                            Submit Review
                          </button>
                        </div>
                        <div className="reviews-list mt-4">
                          {reviews.map((review) => (
                            <div key={review.id} className="review-item" style={{ borderBottom: "1px solid #ddd", padding: "15px 0" }}>
                              <div className="review-rating">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <span
                                    key={star}
                                    className={`bx bxs-star ${star <= review.rating ? "checked" : ""}`}
                                    style={{ color: star <= review.rating ? "#ffc107" : "#e4e5e9", fontSize: "18px" }}
                                  />
                                ))}
                              </div>
                              <div className="review-text" style={{ marginTop: "10px", fontSize: "16px" }}>{review.review}</div>
                              <div className="review-date" style={{ marginTop: "5px", fontSize: "14px", color: "#666" }}>
                                {new Date(review.date).toLocaleDateString()}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="related-products mt-5" style={{ textAlign: "center" }}>
            <div className="container">
              <div className="best-seller-content">
                <h2>Explore More {product.brand} Products</h2>
              </div>
              <div className="row justify-content-center">
                {relatedProducts.map((item) => {
                  const isRelatedOutOfStock = item.qty === 0 || item.status === "Out of Stock";
                  return (
                    <div key={item.id} className="col-lg-3 col-md-4 col-sm-6">
                      <div className="product-card">
                        <img src={item.url} alt={item.name} className="img-fluid" />
                        <h4>{item.name}</h4>
                        <div className="price">
                          <span className="new-price" style={{ color: "green" }}>₹{item.discountedPrice || item.price}</span>&nbsp;&nbsp;
                          {item.discountedPrice && <span className="old-price" style={{ textDecoration: "line-through" }}>₹{item.price}</span>}
                        </div>
                        {isRelatedOutOfStock ? (
                          <button type="button" className="default-btn" style={{ marginTop: "10px", padding: "8px 10px", marginBottom: "15px", cursor: "not-allowed", opacity: 0.7 }} disabled>
                            Out of Stock
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="default-btn"
                            style={{ marginTop: "10px", padding: "8px 10px", marginBottom: "15px" }}
                            onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, discountedPrice: item.discountedPrice, quantity: 1 })}
                          >
                            <i className="bx bxs-cart-add" /> Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
        <br />
        <Subscribe />
        <Footer />
      </div>
    </>
  );
}

export default Shopdetails;

// import { useEffect, useState } from "react";
// import { doc, getDoc, collection, query, where, getDocs, addDoc, onSnapshot, deleteDoc } from "firebase/firestore";
// import { db, auth } from "../firebase";
// import { useParams } from "react-router";
// import Header from "../component/Header";
// import Navbar from "../component/Navbar";
// import Pagetitle from "../component/Pagetitle";
// import Subscribe from "../component/Subscribe";
// import Footer from "../component/Footer";
// import { useCartStore } from "../Store/cart";
// import emailjs from "@emailjs/browser";
// import { onAuthStateChanged } from "firebase/auth";

// function Shopdetails() {
//   let addToCart = useCartStore((state) => state.addToCart);
//   const { productId } = useParams();
//   const [product, setProduct] = useState(null);
//   const [relatedProducts, setRelatedProducts] = useState([]);
//   const [isOutOfStock, setIsOutOfStock] = useState(false);
//   const [reviews, setReviews] = useState([]);
//   const [rating, setRating] = useState(0);
//   const [reviewText, setReviewText] = useState("");
//   const [showEmailInput, setShowEmailInput] = useState(false);
//   const [email, setEmail] = useState("");
//   const [user, setUser] = useState(null);

//   // Check auth state when component mounts
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       if (currentUser?.email) {
//         setEmail(currentUser.email); // Pre-fill email if user is logged in
//       }
//     });
//     return () => unsubscribe();
//   }, []);

//   // Fetch product details and reviews
//   useEffect(() => {
//     const fetchProductDetails = async () => {
//       const docRef = doc(db, "products1", productId);
//       const docSnap = await getDoc(docRef);
//       if (docSnap.exists()) {
//         const productData = { id: docSnap.id, ...docSnap.data() };
//         setProduct(productData);
//         setIsOutOfStock(productData.qty === 0 || productData.status === "Out of Stock");
//         fetchRelatedProducts(productData.brand);
//         fetchReviews(productData.id);
//       } else {
//         console.log("No such product!");
//       }
//     };

//     const fetchRelatedProducts = async (brand) => {
//       if (!brand) return;
//       const q = query(collection(db, "products1"), where("brand", "==", brand));
//       const querySnapshot = await getDocs(q);
//       const products = querySnapshot.docs
//         .map((doc) => ({ id: doc.id, ...doc.data() }))
//         .filter((item) => item.id !== productId);
//       setRelatedProducts(products);
//     };

//     const fetchReviews = async (productId) => {
//       const reviewsRef = collection(db, "reviews");
//       const q = query(reviewsRef, where("productId", "==", productId));
//       const querySnapshot = await getDocs(q);
//       const reviewsList = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setReviews(reviewsList);
//     };

//     fetchProductDetails();
//   }, [productId]);

//   // Handle adding a review
//   const handleAddReview = async () => {
//     if (!reviewText || rating === 0) {
//       alert("Please provide a review and select a rating.");
//       return;
//     }

//     try {
//       const reviewData = {
//         productId,
//         rating,
//         review: reviewText,
//         date: new Date().toISOString(),
//         userId: user?.uid || null,
//         userEmail: user?.email || "Anonymous",
//       };

//       const reviewsRef = collection(db, "reviews");
//       await addDoc(reviewsRef, reviewData);

//       const q = query(reviewsRef, where("productId", "==", productId));
//       const querySnapshot = await getDocs(q);
//       const reviewsList = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setReviews(reviewsList);

//       setRating(0);
//       setReviewText("");
//       alert("Review submitted successfully!");
//     } catch (error) {
//       console.error("Error submitting review:", error);
//       alert("Failed to submit review.");
//     }
//   };

//   // Handle "Notify Me" button click
//   const handleNotifyMe = async () => {
//     if (!email) {
//       alert("Please enter a valid email address.");
//       return;
//     }

//     try {
//       const notificationsRef = collection(db, "notifications");
//       await addDoc(notificationsRef, {
//         productId,
//         productName: product.name,
//         email,
//         userId: user?.uid || null,
//         createdAt: new Date().toISOString(),
//       });

//       alert("You will be notified when the product is back in stock!");
//       setEmail(user?.email || ""); // Reset to user's email if logged in
//       setShowEmailInput(false);
//     } catch (error) {
//       console.error("Error saving notification:", error);
//       alert("Failed to save notification.");
//     }
//   };

//   // Monitor product quantity changes
//   useEffect(() => {
//     if (!productId) return;

//     const productRef = doc(db, "products1", productId);
//     const unsubscribe = onSnapshot(productRef, (doc) => {
//       const productData = doc.data();
//       if (productData.qty > 0) {
//         const notificationsRef = collection(db, "notifications");
//         const q = query(notificationsRef, where("productId", "==", productId));
//         getDocs(q).then((querySnapshot) => {
//           querySnapshot.forEach((doc) => {
//             const notification = doc.data();
//             sendNotificationEmail(productData, notification.email);
//             deleteDoc(doc.ref);
//           });
//         });
//       }
//     });

//     return () => unsubscribe();
//   }, [productId]);

//   // Send email notification using EmailJS
//   const sendNotificationEmail = async (product, email) => {
//     try {
//       const templateParams = {
//         to_email: email,
//         product_name: product.name,
//         product_link: window.location.href,
//       };

//       await emailjs.send(
//         "service_3zbd3mv",
//         "template_hcjr2jt",
//         templateParams,
//         "E9ylnvcWxpZg6DzzG"
//       );

//       console.log("Notification email sent successfully!");
//     } catch (error) {
//       console.error("Error sending notification email:", error);
//     }
//   };

//   if (!product) {
//     return <div className="text-center py-5">Loading product details...</div>;
//   }

//   const handleAddToCart = () => {
//     addToCart({ 
//       id: product.id, 
//       name: product.name, 
//       price: product.price, 
//       discountedPrice: product.discountedPrice, 
//       quantity: 1,
//       image: product.url 
//     });
//   };

//   return (
//     <>
//       <Header />
//       <Navbar />
//       <Pagetitle title="Product Details" />
      
//       <section className="products-details-area bg-fafafa ptb-70">
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-lg-5 col-md-12">
//               <div className="products-details-image">
//                 <img 
//                   src={product.url} 
//                   alt={product.name} 
//                   className="img-fluid rounded shadow"
//                   style={{ maxHeight: "400px", objectFit: "contain" }}
//                 />
//               </div>
//             </div>
            
//             <div className="col-lg-7 col-md-12">
//               <div className="products-details-desc">
//                 <h1 className="mb-3">{product.name}</h1>
                
//                 <div className="price mb-3">
//                   <h3>
//                     <span className="new-price" style={{ color: "green" }}>
//                       ₹{product.discountedPrice || product.price}
//                     </span>
//                     {product.discountedPrice && (
//                       <span className="old-price ml-2" style={{ textDecoration: "line-through" }}>
//                         ₹{product.price}
//                       </span>
//                     )}
//                   </h3>
//                 </div>
                
//                 <div className="products-meta mb-4">
//                   <ul className="list-unstyled">
//                     <li>
//                       <strong>Brand:</strong> <span style={{ color: "green" }}>{product.brand}</span>
//                     </li>
//                     <li>
//                       <strong>Availability:</strong>{" "}
//                       {product.qty === 0 ? (
//                         <span style={{ color: "red" }}>Out of Stock</span>
//                       ) : (
//                         <span style={{ color: "green" }}>In Stock ({product.qty} available)</span>
//                       )}
//                     </li>
//                     <li>
//                       <strong>Mfg Date:</strong> {product.mfgDate}
//                     </li>
//                     <li>
//                       <strong>Exp Date:</strong> {product.expDate}
//                     </li>
//                   </ul>
//                 </div>
                
//                 <div className="products-add-to-cart mb-4">
//                   {isOutOfStock ? (
//                     <div className="d-flex align-items-center">
//                       <button 
//                         className="btn btn-danger mr-3" 
//                         disabled
//                         style={{ padding: "10px 20px" }}
//                       >
//                         Out of Stock
//                       </button>
                      
//                       {!showEmailInput ? (
//                         <button
//                           className="btn btn-primary"
//                           style={{ padding: "10px 20px" }}
//                           onClick={() => setShowEmailInput(true)}
//                         >
//                           Notify When Available
//                         </button>
//                       ) : (
//                         <div className="d-flex align-items-center">
//                           <input
//                             type="email"
//                             className="form-control mr-2"
//                             placeholder="Your email address"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             style={{ width: "250px" }}
//                           />
//                           <button
//                             className="btn btn-success mr-2"
//                             onClick={handleNotifyMe}
//                           >
//                             Submit
//                           </button>
//                           <button
//                             className="btn btn-secondary"
//                             onClick={() => {
//                               setShowEmailInput(false);
//                               setEmail(user?.email || "");
//                             }}
//                           >
//                             Cancel
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <button 
//                       className="btn btn-primary"
//                       style={{ padding: "10px 30px" }}
//                       onClick={handleAddToCart}
//                     >
//                       <i className="bx bxs-cart-add mr-2"></i> Add to Cart
//                     </button>
//                   )}
//                 </div>
                
//                 <div className="product-description mb-4">
//                   <h4>Description</h4>
//                   <p>{product.desc}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="row mt-5">
//             <div className="col-12">
//               <div className="products-details-tabs">
//                 <ul className="nav nav-tabs" id="myTab" role="tablist">
//                   <li className="nav-item">
//                     <a 
//                       className="nav-link active" 
//                       id="reviews-tab" 
//                       data-toggle="tab" 
//                       href="#reviews" 
//                       role="tab" 
//                       aria-controls="reviews"
//                     >
//                       Customer Reviews ({reviews.length})
//                     </a>
//                   </li>
//                 </ul>
                
//                 <div className="tab-content" id="myTabContent">
//                   <div 
//                     className="tab-pane fade show active" 
//                     id="reviews" 
//                     role="tabpanel"
//                   >
//                     <div className="products-reviews mt-4">
//                       <h3>Leave a Review</h3>
                      
//                       <div className="rating mb-3">
//                         {[1, 2, 3, 4, 5].map((star) => (
//                           <i
//                             key={star}
//                             className={`bx bxs-star ${star <= rating ? "text-warning" : "text-secondary"}`}
//                             style={{ cursor: "pointer", fontSize: "24px" }}
//                             onClick={() => setRating(star)}
//                           />
//                         ))}
//                       </div>
                      
//                       <div className="form-group">
//                         <textarea
//                           className="form-control"
//                           rows="5"
//                           placeholder="Share your experience with this product..."
//                           value={reviewText}
//                           onChange={(e) => setReviewText(e.target.value)}
//                         ></textarea>
//                       </div>
                      
//                       <button
//                         className="btn btn-primary mt-2"
//                         onClick={handleAddReview}
//                       >
//                         Submit Review
//                       </button>
                      
//                       <div className="reviews-list mt-5">
//                         <h3>Customer Reviews</h3>
                        
//                         {reviews.length === 0 ? (
//                           <p>No reviews yet. Be the first to review!</p>
//                         ) : (
//                           reviews.map((review) => (
//                             <div 
//                               key={review.id} 
//                               className="review-item mb-4 p-3 border rounded"
//                             >
//                               <div className="d-flex justify-content-between mb-2">
//                                 <div className="rating">
//                                   {[1, 2, 3, 4, 5].map((star) => (
//                                     <i
//                                       key={star}
//                                       className={`bx bxs-star ${star <= review.rating ? "text-warning" : "text-secondary"}`}
//                                     />
//                                   ))}
//                                 </div>
//                                 <small className="text-muted">
//                                   {new Date(review.date).toLocaleDateString()}
//                                 </small>
//                               </div>
                              
//                               <p className="mb-1">
//                                 <strong>{review.userEmail || "Anonymous"}</strong>
//                               </p>
//                               <p>{review.review}</p>
//                             </div>
//                           ))
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {relatedProducts.length > 0 && (
//         <section className="related-products py-5 bg-light">
//           <div className="container">
//             <h2 className="text-center mb-5">More from {product.brand}</h2>
            
//             <div className="row">
//               {relatedProducts.map((item) => {
//                 const isRelatedOutOfStock = item.qty === 0 || item.status === "Out of Stock";
                
//                 return (
//                   <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
//                     <div className="card h-100 shadow-sm">
//                       <img 
//                         src={item.url} 
//                         className="card-img-top p-3" 
//                         alt={item.name}
//                         style={{ height: "200px", objectFit: "contain" }}
//                       />
                      
//                       <div className="card-body">
//                         <h5 className="card-title">{item.name}</h5>
                        
//                         <div className="price mb-3">
//                           <span className="text-success font-weight-bold">
//                             ₹{item.discountedPrice || item.price}
//                           </span>
//                           {item.discountedPrice && (
//                             <small className="text-muted ml-2" style={{ textDecoration: "line-through" }}>
//                               ₹{item.price}
//                             </small>
//                           )}
//                         </div>
                        
//                         {isRelatedOutOfStock ? (
//                           <button 
//                             className="btn btn-outline-danger w-100" 
//                             disabled
//                           >
//                             Out of Stock
//                           </button>
//                         ) : (
//                           <button
//                             className="btn btn-primary w-100"
//                             onClick={() => addToCart({ 
//                               id: item.id, 
//                               name: item.name, 
//                               price: item.price, 
//                               discountedPrice: item.discountedPrice, 
//                               quantity: 1,
//                               image: item.url
//                             })}
//                           >
//                             <i className="bx bxs-cart-add mr-2"></i> Add to Cart
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       )}
      
//       <Subscribe />
//       <Footer />
//     </>
//   );
// }

// export default Shopdetails;