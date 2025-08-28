import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import Sidebar from "../../component/admin/Sidebar";
import Header from "../../component/admin/Header";
import PageTitle from "../../component/admin/PageTitle";
import Footer from "../../component/admin/Footer";
import { FiEdit2, FiTrash2, FiSave, FiX } from "react-icons/fi";

function ViewBrands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editBrandId, setEditBrandId] = useState(null);
  const [editBrandData, setEditBrandData] = useState({ name: "", desc: "" });

  // Fetch brands from Firestore
  const fetchBrands = async () => {
    try {
      const brandsRef = collection(db, "brands");
      const querySnapshot = await getDocs(brandsRef);

      if (querySnapshot.empty) {
        console.warn("No brands found in Firestore!");
      }

      const brandsList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setBrands(brandsList);
    } catch (err) {
      console.error("Error fetching brands:", err);
      setError("Failed to fetch brands. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  // Delete brand
  const deleteBrand = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this brand?");
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "brands", id));
      setBrands(brands.filter((brand) => brand.id !== id));
      alert("Brand deleted successfully!");
    } catch (error) {
      console.error("Error deleting brand:", error);
      alert("Failed to delete brand. Check console for details.");
    }
  };

  // Enable Edit Mode
  const enableEditMode = (id, currentName, currentDesc) => {
    setEditBrandId(id);
    setEditBrandData({ name: currentName, desc: currentDesc });
  };

  // Cancel Edit Mode
  const cancelEditMode = () => {
    setEditBrandId(null);
    setEditBrandData({ name: "", desc: "" });
  };

  // Update Brand in Firestore
  const updateBrand = async (id) => {
    if (!editBrandData.name.trim() || !editBrandData.desc.trim()) {
      alert("Brand name and description cannot be empty!");
      return;
    }

    try {
      const brandRef = doc(db, "brands", id);
      await updateDoc(brandRef, { 
        name: editBrandData.name, 
        desc: editBrandData.desc 
      });

      setBrands(
        brands.map((brand) =>
          brand.id === id ? { ...brand, name: editBrandData.name, desc: editBrandData.desc } : brand
        )
      );

      setEditBrandId(null);
      alert("Brand updated successfully!");
    } catch (error) {
      console.error("Error updating brand:", error);
      alert("Failed to update brand. Check console for details.");
    }
  };

  return (
    <div>
      <Sidebar />
      <Header />
      <div className="pc-container">
        <div className="pc-content">
          <PageTitle title="View Brands" />
          <br />

          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered">
                  <thead className="bg-light-subtle">
                    <tr style={{textAlign: "center"}}>
                      <th>Brand Name</th>
                      <th>Description</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr>
                        <td colSpan="3" className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    )}
                    {error && (
                      <tr>
                        <td colSpan="3" className="text-center text-danger py-4">
                          {error}
                        </td>
                      </tr>
                    )}
                    {brands.length > 0 ? (
                      brands.map((brand) => (
                        <tr key={brand.id} style={{textAlign: "center"}}>
                          <td>
                            {editBrandId === brand.id ? (
                              <input
                                type="text"
                                className="form-control"
                                value={editBrandData.name}
                                onChange={(e) =>
                                  setEditBrandData({ ...editBrandData, name: e.target.value })
                                }
                              />
                            ) : (
                              brand.name || "N/A"
                            )}
                          </td>
                          <td style={{ whiteSpace: "normal", wordWrap: "break-word", maxWidth: "250px" }}>
                            {editBrandId === brand.id ? (
                              <input
                                type="text"
                                className="form-control"
                                value={editBrandData.desc}
                                onChange={(e) =>
                                  setEditBrandData({ ...editBrandData, desc: e.target.value })
                                }
                              />
                            ) : (
                              brand.desc || "N/A"
                            )}
                          </td>
                          <td>
                            <div className="d-flex justify-content-center" style={{ gap: "15px" }}>
                              {editBrandId === brand.id ? (
                                <>
                                  <button
                                    className="btn btn-success btn-sm rounded-circle p-2"
                                    onClick={() => updateBrand(brand.id)}
                                    title="Save Changes"
                                  >
                                    <FiSave className="align-middle" />
                                  </button>
                                  <button
                                    className="btn btn-secondary btn-sm rounded-circle p-2"
                                    onClick={cancelEditMode}
                                    title="Cancel"
                                  >
                                    <FiX className="align-middle" />
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    className="btn btn-warning btn-sm rounded-circle p-2"
                                    onClick={() => enableEditMode(brand.id, brand.name, brand.desc)}
                                    title="Edit Brand"
                                  >
                                    <FiEdit2 className="align-middle" />
                                  </button>
                                  <button
                                    className="btn btn-danger btn-sm rounded-circle p-2"
                                    onClick={() => deleteBrand(brand.id)}
                                    title="Delete Brand"
                                  >
                                    <FiTrash2 className="align-middle" />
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
                          <td colSpan="3" className="text-center py-4">
                            No brands available
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ViewBrands;