// import { useState, useEffect } from "react";
// import { useCartStore } from "../Store/cart";
// import { db } from "../firebase"; // Ensure this path is correct
// import { collection, query, where, getDocs } from "firebase/firestore";

// function CartItem({ id, name, price, discountedPrice, quantity }) {
//   const [imageUrl, setImageUrl] = useState("");
//   const removeCart = useCartStore((state) => state.removeCart);
//   const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
//   const increaseQuantity = useCartStore((state) => state.increaseQuantity);

//   // Fetch product image from Firestore based on product name or ID
//   useEffect(() => {
//     const fetchProductImage = async () => {
//       try {
//         const q = query(collection(db, "products1"), where("name", "==", name)); // Query using name
//         const querySnapshot = await getDocs(q);

//         if (!querySnapshot.empty) {
//           const productData = querySnapshot.docs[0].data();
//           setImageUrl(productData.url); // Assuming 'url' is the field storing the image URL
//         } else {
//           console.log("No product found for:", name);
//           setImageUrl("https://via.placeholder.com/50"); // Fallback image
//         }
//       } catch (error) {
//         console.error("Error fetching product image:", error);
//         setImageUrl("https://via.placeholder.com/50"); // Fallback image on error
//       }
//     };

//     fetchProductImage();
//   }, [name]);

//   return (
//     <tr>
//       <td className="product-thumbnail">
//         <a href="shop-details.html">
//           <img
//             src={imageUrl || "https://via.placeholder.com/50"} // Show placeholder if no image
//             alt={name}
//             width="50"
//             height="50"
//             style={{ borderRadius: "5px" }}
//             onError={(e) => (e.target.src = "https://via.placeholder.com/50")}
//           />
//         </a>
//       </td>
//       <td className="product-name">
//         <a href="shop-details.html">{name}</a>
//       </td>
//       <td className="product-price">
//         <span className="unit-amount">₹{discountedPrice}</span>
//       </td>
//       <td className="product-quantity">
//         <div className="input-counter">
//           <span className="minus-btn">
//             <i className="bx bx-minus" onClick={() => decreaseQuantity(id)} />
//           </span>
//           <input type="text" value={quantity} readOnly />
//           <span className="plus-btn">
//             <i className="bx bx-plus" onClick={() => increaseQuantity(id)} />
//           </span>
//         </div>
//       </td>
//       <td className="product-subtotal">
//         <span className="subtotal-amount">
//           ₹{(discountedPrice * quantity).toFixed(2)}
//         </span>
//         <button
//           type="button"
//           onClick={() => removeCart(id)}
//           className="remove"
//         >
//           <i className="bx bx-x" />
//         </button>
//       </td>
//     </tr>
//   );
// }

// export default CartItem;


import { useState, useEffect } from "react";
import { useCartStore } from "../Store/cart";
import { db } from "../firebase"; // Ensure this path is correct
import { collection, query, where, getDocs } from "firebase/firestore";

function CartItem({ id, name, price, discountedPrice, quantity }) {
  const [imageUrl, setImageUrl] = useState("");
  const [availableQty, setAvailableQty] = useState(0); // Available quantity in the database
  const removeCart = useCartStore((state) => state.removeCart);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);

  // Fetch product image and available quantity from Firestore
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const q = query(collection(db, "products1"), where("name", "==", name)); // Query using name
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const productData = querySnapshot.docs[0].data();
          setImageUrl(productData.url); // Assuming 'url' is the field storing the image URL
          setAvailableQty(productData.qty); // Assuming 'qty' is the field storing the available quantity
        } else {
          console.log("No product found for:", name);
          setImageUrl("https://via.placeholder.com/50"); // Fallback image
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
        setImageUrl("https://via.placeholder.com/50"); // Fallback image on error
      }
    };

    fetchProductDetails();
  }, [name]);

  // Handle increasing quantity, ensuring it doesn't exceed available quantity
  const handleIncreaseQuantity = () => {
    if (quantity < availableQty) {
      increaseQuantity(id);
    } else {
      alert(`Only ${availableQty} items available in stock.`);
    }
  };

  return (
    <tr>
      <td className="product-thumbnail">
        <a>
          <img
            src={imageUrl || "https://via.placeholder.com/50"} // Show placeholder if no image
            alt={name}
            width="50"
            height="50"
            style={{ borderRadius: "5px" }}
            onError={(e) => (e.target.src = "https://via.placeholder.com/50")}
          />
        </a>
      </td>
      <td className="product-name">
        <a>{name}</a>
      </td>
      <td className="product-price">
        <span className="unit-amount">₹{discountedPrice}</span>
      </td>
      <td className="product-quantity">
        <div className="input-counter">
          <span className="minus-btn">
            <i className="bx bx-minus" onClick={() => decreaseQuantity(id)} />
          </span>
          <input type="text" value={quantity} readOnly />
          <span className="plus-btn">
            <i
              className="bx bx-plus"
              onClick={handleIncreaseQuantity}
              style={{ cursor: quantity >= availableQty ? "not-allowed" : "pointer" }} // Disable if quantity >= availableQty
            />
          </span>
        </div>
      </td>
      <td className="product-subtotal">
        <span className="subtotal-amount">
          ₹{(discountedPrice * quantity).toFixed(2)}
        </span>
        <button type="button" onClick={() => removeCart(id)} className="remove">
          <i className="bx bx-x" />
        </button>
      </td>
    </tr>
  );
}

export default CartItem;
