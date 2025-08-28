import { useState } from "react";
import { storage,db } from "../firebase";
import { getDownloadURL, uploadBytes,ref } from "firebase/storage";
import { addDoc, collection } from "firebase/firestore";
import { Products } from "../data/Products";

function Dummy(){
    let [name,setName]=useState("")
    let[image,setImage]=useState(null)
    let[url,setUrl]=useState("")

    async function addProduct() {
        if(image==null){
            alert("please select an image")
            return
        }
        let imageRef = ref(storage,`images/${image.name}`)
        await uploadBytes(imageRef,image)
        let DownloadURL = await getDownloadURL(imageRef)
        setUrl(DownloadURL)


        let colRef=collection(db,"products")
        await addDoc(colRef,{name,url})
        // console.log(Products)
        alert("product saved")
    }
    return(
        <>
        <input value={name} type="text" placeholder="Name:" onChange={(e) => setName(e.target.value)} />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      
        <button type="button" onClick={addProduct}>Add Product</button>

        {url && <img src={url} width="300" />}x
        </>
    )
}
export default Dummy