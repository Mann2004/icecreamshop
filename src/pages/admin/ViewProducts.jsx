import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, getDocs, doc, deleteDoc, updateDoc, query, where } from "firebase/firestore";
import { getStorage, ref, deleteObject } from "firebase/storage";
import Sidebar from "../../component/admin/Sidebar";
import Header from "../../component/admin/Header";
import PageTitle from "../../component/admin/PageTitle";
import Footer from "../../component/admin/Footer";
import { FiEdit2, FiTrash2, FiSave, FiX } from "react-icons/fi";
import emailjs from "@emailjs/browser";

function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editProductId, setEditProductId] = useState(null);
  const [editProductData, setEditProductData] = useState({});
  const [visibleProducts, setVisibleProducts] = useState(5);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsRef = collection(db, "products1");
        const querySnapshot = await getDocs(productsRef);

        const productsList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProducts(productsList);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to fetch products. Check console for details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const removeProduct = async (productId, imageUrl) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await deleteDoc(doc(db, "products1", productId));

      if (imageUrl) {
        const storage = getStorage();
        const imageRef = ref(storage, imageUrl);
        await deleteObject(imageRef);
      }

      setProducts(products.filter((product) => product.id !== productId));
      alert("Product removed successfully!");
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete the product.");
    }
  };

  const enableEditMode = (productId, currentData) => {
    setEditProductId(productId);
    setEditProductData(currentData);
  };

  const cancelEditMode = () => {
    setEditProductId(null);
    setEditProductData({});
  };

  const sendNotificationEmail = async (product, email) => {
    try {
      const templateParams = {
        to_email: email,
        product_name: product.name,
        product_link: window.location.href,
      };

      await emailjs.send(
        "service_ovap0j8",
        "template_mpbxrrj",
        templateParams,
        "qxBSY9oSbFIRBw2Wc"
      );

      console.log("Notification email sent successfully!");
    } catch (error) {
      console.error("Error sending notification email:", error);
    }
  };

  const updateProduct = async (productId) => {
    try {
      const price = parseFloat(editProductData.price) || 0;
      const discount = parseFloat(editProductData.discount) || 0;
      const discountedPrice = Math.round(price - (price * discount) / 100);

      const updatedProductData = {
        ...editProductData,
        price,
        discount,
        discountedPrice,
        qty: parseInt(editProductData.qty) || 0,
      };

      const productRef = doc(db, "products1", productId);
      await updateDoc(productRef, updatedProductData);

      if (updatedProductData.qty > 0) {
        const notificationsRef = collection(db, "notifications");
        const q = query(notificationsRef, where("productId", "==", productId));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
          const notification = doc.data();
          sendNotificationEmail(updatedProductData, notification.email);
          deleteDoc(doc.ref);
        });
      }

      setProducts(
        products.map((product) =>
          product.id === productId ? { ...product, ...updatedProductData } : product
        )
      );

      setEditProductId(null);
      alert("Product updated successfully!");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product.");
    }
  };

  const loadMoreProducts = () => {
    setVisibleProducts((prev) => prev + 5);
  };

  return (
    <div>
      <Sidebar />
      <Header />
      <div className="pc-container">
        <div className="pc-content">
          <PageTitle title="View Products" />
          <br />

          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr style={{ textAlign: "center" }}>
                      <th>Image</th>
                      <th>Brand</th>
                      <th>Name</th>
                      <th>Description</th>
                      <th>Price (₹)</th>
                      <th>Discount</th>
                      <th>Discounted</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr>
                        <td colSpan="9" className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    )}
                    {error && (
                      <tr>
                        <td colSpan="9" className="text-center text-danger py-4">
                          {error}
                        </td>
                      </tr>
                    )}
                    {products.length > 0 ? (
                      products.slice(0, visibleProducts).map((product) => (
                        <tr key={product.id} style={{ textAlign: "center" }}>
                          <td>
                            <img
                              src={product.url || "https://via.placeholder.com/50"}
                              alt={product.name}
                              width="50"
                              height="50"
                              style={{ borderRadius: "5px" }}
                              onError={(e) => (e.target.src = "https://via.placeholder.com/50")}
                            />
                          </td>
                          <td>
                            {editProductId === product.id ? (
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={editProductData.brand || ""}
                                onChange={(e) =>
                                  setEditProductData({ ...editProductData, brand: e.target.value })
                                }
                              />
                            ) : (
                              product.brand || "N/A"
                            )}
                          </td>
                          <td>
                            {editProductId === product.id ? (
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={editProductData.name || ""}
                                onChange={(e) =>
                                  setEditProductData({ ...editProductData, name: e.target.value })
                                }
                              />
                            ) : (
                              product.name || "N/A"
                            )}
                          </td>
                          <td style={{ whiteSpace: "normal", wordWrap: "break-word", maxWidth: "250px" }}>
                            {editProductId === product.id ? (
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={editProductData.desc || ""}
                                onChange={(e) =>
                                  setEditProductData({ ...editProductData, desc: e.target.value })
                                }
                              />
                            ) : (
                              product.desc || "N/A"
                            )}
                          </td>
                          <td>
                            {editProductId === product.id ? (
                              <input
                                type="number"
                                className="form-control form-control-sm"
                                value={editProductData.price || ""}
                                onChange={(e) =>
                                  setEditProductData({ ...editProductData, price: e.target.value })
                                }
                              />
                            ) : (
                              product.price ? `₹${product.price}` : "N/A"
                            )}
                          </td>
                          <td>
                            {editProductId === product.id ? (
                              <input
                                type="number"
                                className="form-control form-control-sm"
                                value={editProductData.discount || ""}
                                onChange={(e) =>
                                  setEditProductData({ ...editProductData, discount: e.target.value })
                                }
                              />
                            ) : (
                              product.discount || "0"
                            )}
                            %
                          </td>
                          <td>₹{product.discountedPrice || "N/A"}</td>
                          <td>
                            {editProductId === product.id ? (
                              <input
                                type="number"
                                className="form-control form-control-sm"
                                value={editProductData.qty || ""}
                                onChange={(e) =>
                                  setEditProductData({ ...editProductData, qty: e.target.value })
                                }
                              />
                            ) : (
                              product.qty || "0"
                            )}
                          </td>
                          <td>
                            <div className="d-flex justify-content-center">
                              {editProductId === product.id ? (
                                <>
                                  <button
                                    className="btn btn-success btn-sm rounded-circle p-2 mx-2"
                                    onClick={() => updateProduct(product.id)}
                                    title="Save"
                                  >
                                    <FiSave />
                                  </button>
                                  <button
                                    className="btn btn-secondary btn-sm rounded-circle p-2 mx-2"
                                    onClick={cancelEditMode}
                                    title="Cancel"
                                  >
                                    <FiX />
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    className="btn btn-warning btn-sm rounded-circle p-2 mx-2"
                                    onClick={() =>
                                      enableEditMode(product.id, {
                                        brand: product.brand,
                                        name: product.name,
                                        desc: product.desc,
                                        price: product.price,
                                        discount: product.discount,
                                        qty: product.qty,
                                      })
                                    }
                                    title="Edit"
                                  >
                                    <FiEdit2 />
                                  </button>
                                  <button
                                    className="btn btn-danger btn-sm rounded-circle p-2 mx-2"
                                    onClick={() => removeProduct(product.id, product.url)}
                                    title="Delete"
                                  >
                                    <FiTrash2 />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      !loading && !error && (
                        <tr>
                          <td colSpan="9" className="text-center py-4">
                            No products available
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {products.length > visibleProducts && (
            <div className="text-center mt-3">
              <button className="btn btn-primary" onClick={loadMoreProducts}>
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ViewProducts;