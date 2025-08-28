import { useState } from "react";
import Footer from "../../component/admin/Footer";
import Header from "../../component/admin/Header";
import PageTitle from "../../component/admin/PageTitle";
import Sidebar from "../../component/admin/Sidebar";
import { addDoc, collection } from "firebase/firestore";
import { error, success } from "../../unit/message";
import { db } from "../../firebase";


function AddBrand() {
    let[name,setName]=useState()
    let[desc,setDesc]=useState()

    async function save(e){
        e.preventDefault()

        try{
            let colRef = collection(db,"brands")
            await addDoc(colRef,{
                name,
                desc,
            })
            success("Brand saved!")
        } catch(err){
            console.log(err)
            error("Something went wrong")
        }
    }


       

    function reset(){
        setName("")
        setDesc("")
    }
    return (
        <>
            <div>

                {/* [ Pre-loader ] End */}
                {/* [ Sidebar Menu ] start */}
                <Sidebar />

                {/* [ Sidebar Menu ] end */}
                {/* [ Header Topbar ] start */}
                <Header />
                {/* [ Header ] end */}
                {/* [ Main Content ] start */}
                <div className="pc-container">
                    <div className="pc-content">
                        {/* [ breadcrumb ] start */}
                        <PageTitle title={"Add Brands"} />
                        
                        {/* [ breadcrumb ] end */}
                        {/* [ Main Content ] start */}
                        <div className="row">
                            {/* [ sample-page ] start */}
                            <div className="col-xl-12">
                                <div className="card">
                                    <div className="card-header">
                                        <h5>Brand Data</h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="mb-3">
                                            <label className="form-label">Brand Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter Brand Name"
                                                onChange={(e)=>setName(e.target.value)}
                                                value={name}
                                            />
                                        </div>

                                        <div className="mb-0">
                                            <label className="form-label">Brand Description</label>
                                            <textarea
                                                className="form-control"
                                                placeholder="Enter Brand Description"
                                                value={desc}
                                                onChange={(e)=>setDesc(e.target.value)}

                                                
                                            />
                                        </div>
                                    </div>
                                </div>


                            </div>
                            <div className="col-xl-12">
                                {/* <div className="card">
                <div className="card-header">
                  <h5>Selling type</h5>
                </div>
                <div className="card-body">
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="Checkselling1"
                      defaultChecked
                    />
                    <label className="form-check-label" htmlFor="Checkselling1">
                      {" "}
                      In-store selling only{" "}
                    </label>
                  </div>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="Checkselling2"
                    />
                    <label className="form-check-label" htmlFor="Checkselling2">
                      {" "}
                      Online Selling only{" "}
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="Checkselling3"
                    />
                    <label className="form-check-label" htmlFor="Checkselling3">
                      {" "}
                      Available both in-store and online{" "}
                    </label>
                  </div>
                </div>
              </div> */}
                                {/* <div className="card">
                <div className="card-header">
                  <h5>Variant</h5>
                </div>
                <div className="card-body">
                  <input
                    className="form-control"
                    id="choices-text-remove-button"
                    type="text"
                    defaultValue="Product variants,variants 2"
                    placeholder="Enter something"
                  />
                </div>
              </div> */}
                                {/* <div className="card">
                <div className="card-header">
                  <h5>Select size</h5>
                </div>
                <div className="card-body">
                  <div className="row g-2">
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite1"
                        name="btn_radio2"
                        defaultChecked
                      />
                      <label
                        className="btn btn-sm btn-light-primary"
                        htmlFor="btnrdolite1"
                      >
                        34
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite2"
                        name="btn_radio2"
                      />
                      <label
                        className="btn btn-sm btn-light-primary"
                        htmlFor="btnrdolite2"
                      >
                        36
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite3"
                        name="btn_radio2"
                      />
                      <label
                        className="btn btn-sm btn-light-primary"
                        htmlFor="btnrdolite3"
                      >
                        38
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite4"
                        name="btn_radio2"
                      />
                      <label
                        className="btn btn-sm btn-light-primary"
                        htmlFor="btnrdolite4"
                      >
                        40
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite5"
                        name="btn_radio2"
                      />
                      <label
                        className="btn btn-sm btn-light-primary"
                        htmlFor="btnrdolite5"
                      >
                        42
                      </label>
                    </div>
                  </div>
                </div>
              </div> */}

                                {/* <div className="card">
                <div className="card-header">
                  <h5>Shipping and Delivery</h5>
                </div>
                <div className="card-body">
                  <div className="mb-0">
                    <label className="form-label">Items Weight</label>
                    <select className="form-select">
                      <option>12.00</option>
                      <option>Category 1</option>
                      <option>Category 2</option>
                      <option>Category 3</option>
                      <option>Category 4</option>
                    </select>
                  </div>
                </div>
              </div> */}
                                {/* <div className="card">
                <div className="card-header">
                  <h5>Status</h5>
                </div>
                <div className="card-body">
                  <div className="row g-2">
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite11"
                        name="btn_radio12"
                        defaultChecked
                      />
                      <label
                        className="btn btn-sm btn-light-success"
                        htmlFor="btnrdolite11"
                      >
                        Active
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite12"
                        name="btn_radio12"
                      />
                      <label
                        className="btn btn-sm btn-light-primary"
                        htmlFor="btnrdolite12"
                      >
                        Processing
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite13"
                        name="btn_radio12"
                      />
                      <label
                        className="btn btn-sm btn-light-danger"
                        htmlFor="btnrdolite13"
                      >
                        Close
                      </label>
                    </div>
                    <div className="col-auto">
                      <input
                        type="radio"
                        className="btn-check"
                        id="btnrdolite14"
                        name="btn_radio12"
                      />
                      <label
                        className="btn btn-sm btn-light-warning"
                        htmlFor="btnrdolite14"
                      >
                        Pending
                      </label>
                    </div>
                  </div>
                </div>
              </div> */}
                            </div>
                            <div className="col-sm-12">
                                <div className="card">
                                    <div className="card-body text-end btn-page">
                                        <button onClick={save} className="btn btn-primary mb-0">Save product</button>
                                        <button type="reset" onClick={reset} className="btn btn-outline-secondary mb-0">
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* [ sample-page ] end */}
                        </div>
                        {/* [ Main Content ] end */}
                    </div>
                </div>
                {/* [ Main Content ] end */}
                <footer className="pc-footer">
                    <div className="footer-wrapper container-fluid">
                        <div className="row">
                            <div className="col-sm-6 my-1">
                                {/* <p className="m-0">
                Made By{" "}
                <a
                  href="https://themeforest.net/user/phoenixcoded"
                  target="_blank"
                >
                  {" "}
                  Mann77
                </a>
              </p> */}
                            </div>
                            <div className="col-sm-6 ms-auto my-1">
                                <ul className="list-inline footer-link mb-0 justify-content-sm-end d-flex">
                                    <li className="list-inline-item">
                                        <a href="../index.html">Home</a>
                                    </li>
                                    <li className="list-inline-item">
                                        <a
                                            href="https://pcoded.gitbook.io/light-able/"
                                            target="_blank"
                                        >
                                            Documentation
                                        </a>
                                    </li>
                                    <li className="list-inline-item">
                                        <a
                                            href="https://phoenixcoded.support-hub.io/"
                                            target="_blank"
                                        >
                                            Support
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>

        </>

    )
}
export default AddBrand;