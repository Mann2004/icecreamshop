import React from "react";
import { Link } from "react-router";
import CartItem from "../component/CartItem";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
import Pagetitle from "../component/Pagetitle";
import Subscribe from "../component/Subscribe";
import { useCartStore } from "../Store/cart";

function Cart() {
  const cart = useCartStore((state) => state.cart || []);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalPrice = useCartStore((state) => state.totalPrice || 0);

  // Define GST percentage (12.5%)
  const GST_PERCENTAGE = 12.5;

  // Calculate GST Amount
  const gstAmount = (totalPrice * GST_PERCENTAGE) / 100;

  // Shipping cost calculation
  const shippingCost = cart.length > 0 && totalPrice >= 100 ? 0 : cart.length > 0 ? 50 : 0;

  // Calculate final total with GST and Shipping
  const totalWithGST = totalPrice + gstAmount;
  const grandTotal = totalWithGST + shippingCost;

  return (
    <>
      <Header />
      <Navbar />
      <Pagetitle title="Cart" />
      <section className="cart-area ptb-70">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12 col-md-12">
              <form>
                <div className="cart-wraps">
                  <div className="cart-table table-responsive">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Name</th>
                          <th>Unit Price</th>
                          <th>Quantity</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.length > 0 ? (
                          cart.map((product) => <CartItem {...product} key={product.id} />)
                        ) : (
                          <tr>
                            <td colSpan="5" className="text-center">Your cart is empty.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div className="cart-buttons">
                    <div className="row align-items-center">
                      <div className="col-lg-7">
                        <Link to="/Shop" className="default-btn">Continue Shopping</Link>
                      </div>
                      <div className="col-lg-5 text-right">
                        {cart.length > 0 && (
                          <button onClick={clearCart} className="default-btn">Clear Cart</button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cart Totals Section (Centered & Covering More Space) */}
                <div className="row justify-content-center mt-4">
                  <div className="col-lg-6">
                    <div className="cart-totals text-center p-4">
                      <h3>Cart Totals</h3>
                      <ul className="list-unstyled">
                        <li className="d-flex justify-content-between">
                          <span>Subtotal</span>
                          <span>₹{totalPrice.toFixed(2)}</span>
                        </li>
                        <li className="d-flex justify-content-between">
                          <span>GST (12.5%)</span>
                          <span>₹{gstAmount.toFixed(2)}</span>
                        </li>
                        <li className="d-flex justify-content-between">
                          <span>Shipping</span>
                          <span>₹{shippingCost.toFixed(2)}</span>
                        </li>
                        <li className="d-flex justify-content-between total-price">
                          <span><b>Total</b></span>
                          <span><b>₹{grandTotal.toFixed(2)}</b></span>
                        </li>
                      </ul>
                      {cart.length > 0 && (
                        <Link to="/checkout" className="default-btn page-btn btn-success mt-3">
                          Proceed to Checkout
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>
      <Subscribe />
      <Footer />

      {/* CSS Adjustments */}
      <style jsx>{`
        .cart-totals {
          border: 1px solid #ddd;
          border-radius: 10px;
          background: #f8f8f8;
          width: 80%; /* Increased width to cover more space */
          max-width: 600px; /* Limited max width for better structure */
          margin: 0 auto; /* Centering it properly */
          padding: 20px; /* Better spacing */
        }
        .total-price {
          font-size: 20px;
          font-weight: bold;
          color: #333;
        }
        .cart-totals ul {
          padding: 0;
        }
        .cart-totals li {
          padding: 10px 0;
          font-size: 16px;
        }
        @media (max-width: 768px) {
          .cart-totals {
            width: 90%; /* More responsive for small screens */
            padding: 15px;
          }
        }
      `}</style>
    </>
  );
}

export default Cart;
