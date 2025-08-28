import { Link } from "react-router"

function Menu(){
    return(
        <>

<section className="categories-area ptb-70">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-sm-6 col-md-6">
          <div className="single-categories-box">
            <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/cat-1.png" alt="image" />
            <div className="content">
              <h3>Popular Items</h3>
              <span>35 Items</span>
              <Link to="/shop" className="default-btn"><i className="bx bx-shopping-bag" /> Shop Now</Link>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-sm-6 col-md-6">
          <div className="single-categories-box">
            <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/cat-2.png" alt="image" />
            <div className="content">
              <h3>New Items</h3>
              <span>25 Items</span>
              <Link to="/shop" className="default-btn"><i className="bx bx-shopping-bag" /> Shop Now</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
        
        </>
    )
}
 export default Menu