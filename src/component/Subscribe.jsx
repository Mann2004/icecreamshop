import { addDoc, collection } from "firebase/firestore"
import { useState } from "react"
import { db } from "../firebase"



function Subscribe(){
  let [email,setEmail]=useState("")

 async function submit(e){
    e.preventDefault()
    console.log(email)

    let colRef=collection(db,"newletter")
    await addDoc(colRef,{
      "email":email,

    })

    alert("savad")
  }


  
    return(
        <>
        <section className="subscribe-area">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h2>Subscribe Now</h2>
          <p>Subscribe for getting our latest items update regularly</p>
        </div>
        <div className="col-lg-6">
          <form className="newsletter-form" method="post">
            <input onChange={(e)=>setEmail(e.target.value)} type="email" className="form-control" placeholder="Enter Your Email" name="EMAIL" required autoComplete="off" />
            <button onClick={submit} className="default-btn" type="submit">
              Subscribe
            </button>
            <div id="validator-newsletter" className="form-result" />
          </form>
        </div>
      </div>
    </div>
  </section>
        
        </>
    )
}
 export default Subscribe