// import { useState } from "react";
// import { Link } from "react-router";
// import { useCartStore } from "../Store/cart";

// function Icecream({ id, name, brand, price, discountedPrice, url }) {
//   let addToCart = useCartStore((state) => state.addToCart);
  
//   // Modal state
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedImage, setSelectedImage] = useState("");

//   // Function to open the modal and set the selected image
//   const handleOpenModal = (imageUrl) => {
//     setSelectedImage(imageUrl);
//     setIsModalOpen(true);
//   };

//   // Function to close the modal
//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedImage("");
//   };

//   return (
//     <>
//       <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
//         <div className="single-products-box">
//           <div className="image">
//             {/* Clicking on the image redirects to product details */}
//             <Link to={`/shopdetails/${id}`} className="d-block">
//               <img src={url} alt={name} />
//             </Link>
//             <button
//               onClick={() => addToCart({ id, name, price, discountedPrice, quantity: 1 })}
//               className="add-to-cart-btn"
//             >
//               <i className="bx bx-cart" /> Add To Cart
//             </button>

//             <ul className="products-button">
//               <li>
//                 <Link to={`/shopdetails/${id}`} className="alt-btn">
//                   <i className="bx bx-show-alt" />
//                 </Link>
//               </li>
//               <li>
//                 {/* Scan button now has same styling as alt button */}
//                 <button className="popup-btn alt-btn" onClick={() => handleOpenModal(url)}>
//                   <i className="bx bx-scan" />
//                 </button>
//               </li>
//             </ul>
//           </div>
//           <div className="content text-center">
//             <h3><Link to={`/shopdetails/${id}`}>{brand}</Link></h3>
//             <h3><Link to={`/shopdetails/${id}`}>{name}</Link></h3>
//             <div className="price">
//               <span className="old-price">₹{price}</span> &nbsp; &nbsp;
//               <span className="new-price">₹{discountedPrice}</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modal for Viewing the Original Image */}
//       {isModalOpen && (
//         <div className="modal-overlay" onClick={handleCloseModal}>
//           <div className="modal-content">
//             <img src={selectedImage} alt="Original Product" />
//             <button className="close-modal" onClick={handleCloseModal}>×</button>
//           </div>
//         </div>
//       )}

//       {/* Styles for the Buttons and Modal */}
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
//           max-width: 500px;
//           text-align: center;
//         }
//         .modal-content img {
//           max-width: 100%;
//           height: auto;
//           border-radius: 8px;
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

//         /* Alt Button Styling (Same for Scan Button) */
//         .alt-btn {
//           display: inline-flex;
//           justify-content: center;
//           align-items: center;
//           width: 40px;
//           height: 40px;
//           background: #f5f5f5;
//           color: #333;
//           border-radius: 50%;
//           font-size: 20px;
//           transition: all 0.3s ease-in-out;
//           border: none;
//           cursor: pointer;
//         }

//         .alt-btn:hover {
//           background:rgb(20, 19, 19);
//           color: white;
//         }
//       `}</style>
//     </>
//   );
// }

// export default Icecream;

import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useCartStore } from "../Store/cart";
import { db } from "../firebase"; // Ensure this path is correct
import { collection, query, where, getDocs } from "firebase/firestore";

function Icecream({ id, name, brand, price, discountedPrice, url }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [availableQty, setAvailableQty] = useState(0); // Available quantity in the database
  const [isOutOfStock, setIsOutOfStock] = useState(false); // Track if the product is out of stock
  const addToCart = useCartStore((state) => state.addToCart);

  // Fetch product details (qty and status) from Firestore
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const q = query(collection(db, "products1"), where("name", "==", name)); // Query using name
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const productData = querySnapshot.docs[0].data();
          setAvailableQty(productData.qty || 0); // Assuming 'qty' is the field storing the available quantity
          setIsOutOfStock(productData.qty === 0 || productData.status === "Out of Stock"); // Check if out of stock
        } else {
          console.log("No product found for:", name);
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
      }
    };

    fetchProductDetails();
  }, [name]);

  // Function to open the modal and set the selected image
  const handleOpenModal = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  };

  // Function to close the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage("");
  };

  return (
    <>
      <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
        <div className="single-products-box">
          <div className="image">
            {/* Clicking on the image redirects to product details */}
            <Link to={`/shopdetails/${id}`} className="d-block">
              <img src={url} alt={name} />
            </Link>

            {/* Conditionally render "Add to Cart" button or "Out of Stock" text */}
            {isOutOfStock ? (
              <button className="add-to-cart-btn" disabled style={{ cursor: "not-allowed", opacity: 0.7 }}>
                Out of Stock
              </button>
            ) : (
              <button
                onClick={() => addToCart({ id, name, price, discountedPrice, quantity: 1 })}
                className="add-to-cart-btn"
              >
                <i className="bx bx-cart" /> Add To Cart
              </button>
            )}

            <ul className="products-button">
              <li>
                <Link to={`/shopdetails/${id}`} className="alt-btn">
                  <i className="bx bx-show-alt" />
                </Link>
              </li>
              <li>
                {/* Scan button now has same styling as alt button */}
                <button className="popup-btn alt-btn" onClick={() => handleOpenModal(url)}>
                  <i className="bx bx-scan" />
                </button>
              </li>
            </ul>
          </div>
          <div className="content text-center">
            <h3><Link to={`/shopdetails/${id}`}>{brand}</Link></h3>
            <h3><Link to={`/shopdetails/${id}`}>{name}</Link></h3>
            <div className="price">
              <span className="old-price">₹{price}</span> &nbsp; &nbsp;
              <span className="new-price">₹{discountedPrice}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Viewing the Original Image */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content">
            <img src={selectedImage} alt="Original Product" />
            <button className="close-modal" onClick={handleCloseModal}>×</button>
          </div>
        </div>
      )}

      {/* Styles for the Buttons and Modal */}
      <style>{`
        /* Modal Styling */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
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
          max-width: 500px;
          text-align: center;
        }
        .modal-content img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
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

        /* Alt Button Styling (Same for Scan Button) */
        .alt-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 40px;
          height: 40px;
          background: #f5f5f5;
          color: #333;
          border-radius: 50%;
          font-size: 20px;
          transition: all 0.3s ease-in-out;
          border: none;
          cursor: pointer;
        }

        .alt-btn:hover {
          background: rgb(20, 19, 19);
          color: white;
        }

        /* Disabled "Add to Cart" Button Styling */
        .add-to-cart-btn:disabled {
          cursor: not-allowed;
          opacity: 0.7;
        }
      `}</style>
    </>
  );
}

export default Icecream;
