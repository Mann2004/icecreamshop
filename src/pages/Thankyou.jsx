import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { db } from "../firebase"; // Import db from firebase.js

function ThankYou() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const orderRef = db.collection("orders").doc(orderId); // Firebase v8 syntax
        const orderSnap = await orderRef.get();

        if (orderSnap.exists) {
          setOrder(orderSnap.data());
        } else {
          console.log("No such order found!");
        }
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!order) {
    return <div>Order not found!</div>;
  }

  return (
    <div>
      <h1>Thank You!</h1>
      <p>Order ID: {orderId}</p>
      <p>Status: {order.status}</p>
      <p>Amount: ₹{order.amount.toFixed(2)}</p>
    </div>
  );
}

export default ThankYou;