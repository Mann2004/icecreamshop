import { Link } from "react-router"

function Pagetitle({title}){
    return(
        <>
         <div className="page-title-area">
    <div className="container">
      <div className="page-title-content">
        <h1>{title}</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center">
            <li className="breadcrumb-item">
              <Link to="/home">Home</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </div>
  </div>
        </>
    )
}
 export default Pagetitle