import { Link } from "react-router"

function BestSeller(){
    return(
        <>
        

        <section className="limited-offer-area ptb-70">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="limited-offer-product bg-color">
            <span>Deal of the week</span>
            <h3>
              Special Ice Cream
            </h3>
            <div id="timer">
              <div id="days" />
              <div id="hours" />
              <div id="minutes" />
              <div id="seconds" />
            </div>
            <Link to="/shop" className="default-btn icon" ><i className="bx bx-shopping-bag" />
            Shop Now </Link>
              
            
            <div className="limited-offer-img">
              <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/limited-offer-img.png" alt="Image" />
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="best-seller-content">
            <h2>Best Seller Products</h2>
            <div className="row">
              <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
                <div className="single-products-box">
                  <div className="image">
                    
                      <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/8.jpg" alt="image" />
                   
                    
                    <ul className="products-button">
                     
                      
                     
                    </ul>
                  </div>
                  <div className="content">
                    <h3>Chocolate</h3>
                    <div className="price">
                      <span className="new-price">₹25</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
                <div className="single-products-box">
                  <div className="image">
                   
                      <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/7.jpg" alt="image" />
                    
                    
                    <ul className="products-button">
                      
                    </ul>
                  </div>
                  <div className="content">
                    <h3>Choc Chip Cookie Dough</h3>
                    <div className="price">
                      <span className="new-price">₹20</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
                <div className="single-products-box">
                  <div className="image">
                    
                      <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/6.jpg" alt="image" />
                    
                    
                    <ul className="products-button">
                     
                    </ul>
                  </div>
                  <div className="content">
                    <h3>Brown Sugar Cookie</h3>
                    <div className="price">
                      <span className="new-price">₹15</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
                <div className="single-products-box">
                  <div className="image">
                    
                      <img src="../../glaciajo.mhrtheme.com/wp-content/uploads/2021/12/5.jpg" alt="image" />
                    
                    
                    <ul className="products-button">
                     
                    </ul>
                  </div>
                  <div className="content">
                    <h3>Bourbon Cherries Jubilee</h3>
                    <div className="price">
                      <span className="new-price">₹20</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
 
        </>
    )
}
 export default BestSeller