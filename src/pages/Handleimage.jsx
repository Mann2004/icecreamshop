import { useState, useEffect } from "react";
import {
    ref,
    uploadBytes, getDownloadURL,
    listAll


} from "firebase/storage";
import { storage } from "../firebase";
import { v4 } from "uuid";
import '/src/App.css';

function Handleimage() {
    const [imageUpload, setImageUpload] = useState(null);
    const [imageList, setImageList] = useState([]);

    const imagesListRef = ref(storage, "images/");
    const uploadimage = () => {
        if (imageUpload == null) return;
        const imageRef = ref(storage, `images/${imageUpload.name + v4()}`);
        uploadBytes(imageRef, imageUpload).then((snapshot) => {
            getDownloadURL(snapshot.ref).then((url) => {
                setImageUrls((prev) => [...prev, url]);
            });
        });
    };

    useEffect(() => {
        listAll(imagesListRef).then((response) => {
            response.items.forEach((item) => {
                getDownloadURL(item).then((url) => {
                    setImageList((prev) => [...prev, url]);
                });
            });
        });
    }, []);
    return (
        <div className="imgupload">
  <label htmlFor="fileInput">Choose Image</label>
  <input
    id="fileInput"
    type="file"
    onChange={(event) => {
      setImageUpload(event.target.files[0]);
    }}
  />
  <button onClick={uploadimage}>Upload Image</button>
  <div className="image-list">
    {imageList.map((url, index) => (
      <img key={index} src={url} alt={`Uploaded ${index + 1}`} />
    ))}
  </div>
</div>

    )




}

export default Handleimage