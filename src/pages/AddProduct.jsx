import { useState } from "react";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
import Pagetitle from "../component/Pagetitle";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase";
import Subscribe from "../component/Subscribe";
import { error, success } from "../unit/message";
import { storage, db } from "../firebase";
import {
  ref,
  getDownloadURL,
  getStorage,
  uploadBytesResumable,
} from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";

function AddProduct() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discountedPrice, setDiscountedPrice] = useState("");
  const [image, setImage] = useState(null);
  const [imageError, setImageError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [uploadError, setUploadError] = useState("");

  const types = ["image/jpg", "image/jpeg", "image/png", "image/PNG"];
  
  const handleProductImg = (e) => {
    let selectedFile = e.target.files[0];
    if (selectedFile) {
      if (types.includes(selectedFile.type)) {
        setImage(selectedFile);
        setImageError("");
      } else {
        setImage(null);
        setImageError("Please select a valid image file type (png or jpg)");
      }
    } else {
      console.log("Please select your file");
    }
  };

  const handleAddProducts = async (e) => {
    e.preventDefault();

    if (!image) {
      setImageError("Please select an image.");
      return;
    }

    const storage = getStorage(); // Initialize Firebase Storage
    const storageRef = ref(storage, `product-images/${image.name}`); // Create a reference to the file path

    const uploadTask = uploadBytesResumable(storageRef, image);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        console.log(`Upload is ${progress}% done`);
      },
      (error) => setUploadError(error.message),
      async () => {
        try {
          const downloadURL = await getDownloadURL(storageRef);
          await addDoc(collection(db, "Products"), {
            title,
            description,
            price: Number(price),
            discountedPrice: Number(discountedPrice),
            url: downloadURL,
          });

          setSuccessMsg("Product added successfully");
          setTitle("");
          setDescription("");
          setPrice("");
          setDiscountedPrice("");
          document.getElementById("file").value = "";
          setImageError("");
          setUploadError("");

          setTimeout(() => {
            setSuccessMsg("");
          }, 3000);
        } catch (error) {
          setUploadError(error.message);
        }
      }
    );
  };

  

  return (
    <>
      <Header />
      <Navbar />
      <Pagetitle title="Add Products" />
      <section className="signup-area ptb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="signup-form">
                <h2>Add Products</h2>
                <form autoComplete="off" className="form-group" onSubmit={handleAddProducts}>
                  <label>Product Title</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                  />
                  <br />
                  <label>Product Description</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                  />
                  <br />
                  <label>Product Price</label>
                  <input
                    type="number"
                    className="form-control"
                    required
                    onChange={(e) => setPrice(e.target.value)}
                    value={price}
                  />
                  <br />
                  <label>Discounted Price</label>
                  <input
                    type="number"
                    className="form-control"
                    required
                    onChange={(e) => setDiscountedPrice(e.target.value)}
                    value={discountedPrice}
                  />
                  <br />
                  <label>Upload Product Image</label>
                  <input
                    type="file"
                    id="file"
                    className="form-control"
                    required
                    onChange={handleProductImg}
                  />

                  {imageError && (
                    <>
                      <br />
                      <div className="error-msg">{imageError}</div>
                    </>
                  )}
                  <br />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      textAlign: "center",
                    }}
                  >
                    <button type="submit" className="btn btn-success btn-md">
                      SUBMIT
                    </button>
                  </div>
                </form>
                {uploadError && (
                  <>
                    <br />
                    <div className="error-msg">{uploadError}</div>
                  </>
                )}
                {successMsg && (
                  <>
                    <br />
                    <div className="success-msg">{successMsg}</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END SIGNUP AREA */}
      {/* START SUBSCRIBE AREA */}
      <Subscribe />
      <Footer />
      <div className="go-top">
        <i className="bx bx-chevrons-up" />
      </div>
      {/* END GO TOP AREA */}
    </>
  );
}

export default AddProduct;
