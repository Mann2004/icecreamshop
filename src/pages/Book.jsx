import Footer from "../component/Footer"
import Header from "../component/Header"
import Navbar from "../component/Navbar"
import Pagetitle from "../component/Pagetitle"
import Subscribe from "../component/Subscribe"

function Book(){
    return(
        <>
        
      <div>
  
 <Header/>
  <Navbar/>
  <Pagetitle title="Book"/>
  <section className="book-a-table-area ptb-70">
    <div className="container">
      <div className="book-a-table-bg ptb-70">
        <div className="booking-section-title">
          <h2><span>Book</span> A Table Now</h2>
        </div>
        <form>
          <div className="row">
            <div className="col-lg-6">
              <div className="form-group">
                <input type="text" className="form-control" id="Name" placeholder="Name" />
                <i className="bx bx-user" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group">
                <input type="email" className="form-control" id="Email" placeholder="Email" />
                <i className="bx bx-envelope" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group">
                <div className="input-group date" id="datetimepicker">
                  <input type="date" className="form-control" id="Date" placeholder="Select Date" />
                  <span className="input-group-addon" />
                </div>	
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group">
                <select id="Time" className="form-control">
                  <option value="Select Time">Select Time</option>
                  <option value="10 am - 11 am">10 am - 11 am</option>
                  <option value="11 am - 12 am">11 am - 12 am</option>
                  <option value="12 pm - 1 pm">12 pm - 1 pm</option>
                  <option value="1 pm - 2 pm">1 pm - 2 pm</option>
                  <option value="2 pm - 3 pm">2 pm - 3 pm</option>
                  <option value="3 pm - 4 pm">3 pm - 4 pm</option>
                  <option value="4 pm - 5 pm">4 pm - 5 pm</option>
                  <option value="5 pm - 6 pm">5 pm - 6 pm</option>
                  <option value="6 pm - 7 pm">6 pm - 7 pm</option>
                  <option value="7 pm - 8 pm">7 pm - 8 pm</option>
                  <option value="8 pm - 9 pm">8 pm - 9 pm</option>
                  <option value="9 pm - 10 pm">9 pm - 10 pm</option>
                </select>
                <i className="bx bx-time" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group">
                <select id="Person" className="form-control">
                  <option value="Select Person">Select Person</option>
                  <option value="1-5 Person">1-5 Person</option>
                  <option value="6-10 Person">6-10 Person</option>
                  <option value="10-15 Person">10-15 Person</option>
                  <option value="15-20 Person">15-20 Person</option>
                  <option value="20 + Person">20 + Person</option>
                </select>
                <i className="bx bx-user-plus" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-group">
                <select id="Position" className="form-control">
                  <option value="Select Table Position">Select Table Position</option>
                  <option value="East - 01">East - 01</option>
                  <option value="East - 02">East - 02</option>
                  <option value="East - 03">East - 03</option>
                  <option value="East - 04">East - 04</option>
                  <option value="West - 01">West - 01</option>
                  <option value="West - 02">West - 02</option>
                  <option value="West - 03">West - 03</option>
                  <option value="West - 04">West - 04</option>
                </select>
                <i className="bx bx-table" />
              </div>
            </div>
            <div className="col-12">
              <div className="book-table-btn">
                <button type="submit" className="default-btn icon">
                  Book Now
                  <i className="bx bx-right-arrow-alt" />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
  
  <Subscribe/>
  <Footer/>
  <div className="go-top">
    <i className="bx bx-chevrons-up" />
  </div>
  {/* END GO TOP AREA */}
</div>


        </>
    )
}
 export default Book