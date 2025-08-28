import { useState, useEffect } from "react";
import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import Footer from "../component/Footer";
import Header from "../component/Header";
import Icecream from "../component/Icecream";
import Navbar from "../component/Navbar";
import Pagetitle from "../component/Pagetitle";

function Shop() {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // Pagination state
  const itemsPerPage = 6; // Number of items per page

  useEffect(() => {
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(db, "products1"));
      const productsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productsData);
    };

    const getBrands = () => {
      let colRef = collection(db, "brands");
      onSnapshot(colRef, (snapshot) => {
        let result = [];
        snapshot.docs.forEach((doc) => {
          result.push({ id: doc.id, ...doc.data() });
        });
        setBrands(result);
      });
    };

    fetchProducts();
    getBrands();
  }, []);

  const getBrandCount = (brandName) => {
    return products.filter((product) => product.brand === brandName).length;
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (!selectedBrand || product.brand === selectedBrand)
  );

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    let sortedProducts = [...filteredProducts];

    switch (e.target.value) {
      case "lowToHigh":
        sortedProducts.sort(
          (a, b) => (a.discountedPrice || a.price) - (b.discountedPrice || b.price)
        );
        break;
      case "highToLow":
        sortedProducts.sort(
          (a, b) => (b.discountedPrice || b.price) - (a.discountedPrice || a.price)
        );
        break;
      default:
        sortedProducts = [...filteredProducts];
        break;
    }
    setProducts(sortedProducts);
  };

  const handleShowAll = () => {
    setSelectedBrand(null);
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <>
      <Header />
      <Navbar />
      <Pagetitle title="shop" />
      <section className="products-area ptb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-12">
              <aside className="widget-area left-sidebar secondary">
                <div className="widget widget_search">
                  <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <label>
                      <span className="screen-reader-text">Search for:</span>
                      <input
                        type="search"
                        className="search-field"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </label>
                    <button type="submit">
                      <i className="bx bx-search-alt" />
                    </button>
                  </form>
                </div>
                <section className="widget widget_categories">
                  <h3 className="widget-title">Brands</h3>
                  <ul>
                    <li>
                      <a
                        href="#"
                        onClick={handleShowAll}
                        style={{ color: !selectedBrand ? "red" : "black", fontWeight: !selectedBrand ? "bold" : "normal", cursor: "pointer" }}
                      >
                        Show All
                      </a>
                    </li>
                    {brands.map((brand) => (
                      <li key={brand.id}>
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedBrand(brand.name === selectedBrand ? null : brand.name);
                          }}
                          style={{
                            fontWeight: brand.name === selectedBrand ? "bold" : "normal",
                            color: brand.name === selectedBrand ? "red" : "black",
                            cursor: "pointer",
                          }}
                        >
                          {brand.name}
                        </a>
                        <span className="post_count">({getBrandCount(brand.name)})</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </aside>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="shop-grid-sorting row align-items-center">
                <div className="col-lg-6 col-md-6 result-count">
                  <h5>
                    We found total <span className="count"><b>{filteredProducts.length}</b></span> products available for you
                  </h5>
                </div>
                <div className="col-lg-6 col-md-6 ordering">
                  <div className="select-box">
                    <label>Sort By:</label>
                    <select value={sortBy} onChange={handleSortChange}>
                      <option value="default">Default</option>
                      <option value="lowToHigh">Price: low to high</option>
                      <option value="highToLow">Price: high to low</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="row">
                {currentItems.length > 0 ? (
                  currentItems.map((product, index) => (
                    <Icecream key={product.id} {...product} index={index} />
                  ))
                ) : (
                  <p>No products found</p>
                )}
              </div>
              {/* Pagination Buttons */}
              <div className="pagination" style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  style={{
                    margin: "0 10px",
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    backgroundColor: currentPage === 1 ? "#ccc" : "#007bff",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                  }}
                >
                  &lt;
                </button>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  style={{
                    margin: "0 10px",
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    backgroundColor: currentPage === totalPages ? "#ccc" : "#007bff",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                  }}
                >
                   &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <div className="go-top">
        <i className="bx bx-chevrons-up" />
      </div>
    </>
  );
}

export default Shop;