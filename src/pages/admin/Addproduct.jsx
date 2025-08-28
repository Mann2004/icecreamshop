import { useEffect, useState } from "react";
import Footer from "../../component/admin/Footer";
import Header from "../../component/admin/Header";
import PageTitle from "../../component/admin/PageTitle";
import Sidebar from "../../component/admin/Sidebar";
import { collection, onSnapshot, addDoc } from "firebase/firestore";
import { db, storage } from "../../firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { error, success } from "../../unit/message";
import { Link } from "react-router"; // Fixed import

function AddProduct() {
  let [brands, setBrands] = useState([]);

  useEffect(() => {
    getData();
  }, []); // Fixed useEffect call

  async function getData() {
    let colRef = collection(db, "brands");
    onSnapshot(colRef, (snapshot) => {
      let result = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setBrands(result);
    });
  }

  let [name, setName] = useState("");
  let [brand, setBrand] = useState("");
  let [desc, setDesc] = useState("");
  let [price, setPrice] = useState("");
  let [discount, setDiscount] = useState("");
  let [discountedPrice, setDiscountedPrice] = useState("");
  let [qty, setQty] = useState(""); // New state for quantity
  let [image, setImage] = useState(null);
  let [mfgDate, setMfgDate] = useState("");
  let [expDate, setExpDate] = useState("");

  function handleDiscount(e) {
    let discountValue = e.target.value;
    setDiscount(discountValue);
    setDiscountedPrice(price ? price - price * (discountValue / 100) : "");
  }

  async function addProduct() {
    if (!image) {
      error("Please select an image");
      return;
    }
    let imageRef = ref(storage, `images/${image.name}`);
    await uploadBytes(imageRef, image);
    let url = await getDownloadURL(imageRef);

    let colRef = collection(db, "products1");
    await addDoc(colRef, {
      name,
      desc,
      brand,
      price,
      discount,
      discountedPrice,
      qty, // Add quantity to Firestore
      url,
      mfgDate, // Add manufacturing date
      expDate, // Add expiry date
    });
    success("Product saved");
    resetForm(); // Reset form after saving
  }

  function resetForm() {
    setName("");
    setBrand("No value");
    setDesc("");
    setPrice("");
    setDiscount("");
    setDiscountedPrice("");
    setQty(""); // Reset quantity
    setImage(null);
    setMfgDate(""); // Reset manufacturing date
    setExpDate(""); // Reset expiry date
  }

  return (
    <div>
      <Sidebar />
      <Header />
      <div className="pc-container">
        <div className="pc-content">
          <PageTitle title={"Add Product"} />
          <div className="row">
            <div className="col-xl-12">
              <div className="card">
                <div className="card-header">
                  <h5>Product Details</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">Product Name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      type="text"
                      className="form-control"
                      placeholder="Enter Product Name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Brand</label>
                    <div className="d-flex align-items-center justify-content-between">
                      <select
                        className="form-select me-2"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                      >
                        <option value="No value">-----Select Brand-----</option>
                        {brands &&
                          brands.map((brand, index) => (
                            <option key={index} value={brand.name}>{brand.name}</option>
                          ))}
                      </select> &nbsp;&nbsp;
                      <Link to="/addbrand">
                        <button className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" >
                          Add Brand
                        </button>
                      </Link>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Manufacturing Date</label>
                    <input
                      value={mfgDate}
                      onChange={(e) => setMfgDate(e.target.value)}
                      type="date"
                      className="form-control"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Expiry Date</label>
                    <input
                      value={expDate}
                      onChange={(e) => setExpDate(e.target.value)}
                      type="date"
                      className="form-control"
                    />
                  </div>

                  <div className="mb-0">
                    <label className="form-label">Product Description</label>
                    <textarea
                      onChange={(e) => setDesc(e.target.value)}
                      value={desc}
                      className="form-control"
                      placeholder="Enter Product Description"
                      defaultValue={""}
                    />
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-header">
                  <h5>Pricing</h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label d-flex align-items-center">
                          Price
                          <i
                            className="ph-duotone ph-info ms-1"
                            data-bs-toggle="tooltip"
                            data-bs-title="Price"
                          />
                        </label>
                        <div className="input-group mb-3">
                          <span className="input-group-text">₹</span>
                          <input
                            onChange={(e) => setPrice(e.target.value)}
                            type="text"
                            className="form-control"
                            placeholder="Price"
                            value={price} 
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label d-flex align-items-center">
                          Discount
                          <i
                            className="ph-duotone ph-info ms-1"
                            data-bs-toggle="tooltip"
                            data-bs-title="Compare at price"
                          />
                        </label>
                        <div className="input-group mb-3">
                          <span className="input-group-text">%</span>
                          <input
                            onChange={handleDiscount}
                            type="text"
                            className="form-control"
                            placeholder="Compare at price"
                            value={discount}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label d-flex align-items-center">
                          Discounted Price
                          <i
                            className="ph-duotone ph-info ms-1"
                            data-bs-toggle="tooltip"
                            data-bs-title="Discounted Price"
                          />
                        </label>
                        <div className="input-group mb-3">
                          <span className="input-group-text">₹</span>
                          <input
                            value={discountedPrice}
                            type="text"
                            className="form-control"
                            placeholder="Discounted Price"
                            readOnly // Make it read-only
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label d-flex align-items-center">
                          Quantity
                          <i
                            className="ph-duotone ph-info ms-1"
                            data-bs-toggle="tooltip"
                            data-bs-title="Available Quantity"
                          />
                        </label>
                        <div className="input-group mb-3">
                          <span className="input-group-text">Qty</span>
                          <input
                            value={qty}
                            onChange={(e) => setQty(e.target.value)}
                            type="number"
                            className="form-control"
                            placeholder="Available Quantity"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-12">
              <div className="card">
                <div className="card-header">
                  <h5>Product image</h5>
                </div>
                <div className="card-body">
                  <div className="mb-0">
                    <p>
                      <span className="text-danger">*</span> Recommended
                      resolution is 640*640 with file size
                    </p>
                    <label
                      className="btn btn-outline-secondary"
                      htmlFor="flupld"
                    >
                      <i className="ti ti-upload me-2" /> Click to Upload
                    </label>
                    <input
                      onChange={(e) => setImage(e.target.files[0])}
                      type="file"
                      id="flupld"
                      className="d-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-12">
              <div className="card">
                <div className="card-body text-end btn-page">
                  <button
                    className="btn btn-primary mb-0"
                    type="button"
                    onClick={addProduct}
                  >
                    Save product
                  </button>
                  <button className="btn btn-outline-secondary mb-0" type="button" onClick={resetForm}>
                      Reset
                    </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default AddProduct;