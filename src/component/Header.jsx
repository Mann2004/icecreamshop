function Header(){
    return(
        <>
         <div className="header-area"> 
    <div className="top-header-area">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <ul className="heading-left-part">
              <li>
                <i className="bx bx-phone-call" />
                <span>Call Us:</span>
                <a href="tel:+123-456-789">+91 79904 56948</a>
              </li>
              <li>
                <i className="bx bx-envelope" />
                <span>Email:</span>
                <a href="mailto:hello@example.com">support@ultrontechnologies.in</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-6">
            <ul className="heading-right-part">
              <li>
                <a href="#">
                  <i className="bx bxl-facebook" />
                </a>
              </li>
              {/* <li>
                <a href="#">
                  <i className="bx bxl-twitter" />
                </a>
              </li> */}
              <li>
                <a href="#">
                  <i className="bx bxl-linkedin" />
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="bx bxl-instagram" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
        </>
    )
}
 export default Header