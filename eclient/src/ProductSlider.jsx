import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom"; // For navigation
import "bootstrap/dist/css/bootstrap.min.css";

const ProductSlider = () => {
  const [products, setProducts] = useState([]);
  const scrollRef = useRef(null);



  useEffect(() => {
  axios.get("http://localhost:5000/api/products/list")
    .then((res) => {
      console.log("Fetched products:", res.data); // 🔍 Check this output
      setProducts(res.data);
    })
    .catch((err) => console.error("Error fetching products", err));
}, []);

  const scrollBy = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="container-fluid my-4 px-4">
      <h2 className="mb-3">Top Deals</h2>
      <div className="d-flex align-items-center">
        <button className="btn btn-outline-secondary me-2"
         onClick={() => scrollBy(-900)}>
          <ChevronLeft />
        </button>

        <div
          ref={scrollRef}
          className="d-flex overflow-auto flex-nowrap w-100"
          style={{
            scrollBehavior: "smooth",
            paddingBottom: "10px",
          }}
        >
          {products.map((product) => (
            
             <Link key={product._id} to={`/user-dashboard/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card mx-2 flex-shrink-0" style={{ width: "220px" }}>
                <img
                  src={product.ImageUrl}
                  className="card-img-top p-3"
                  alt={product.Productname}
                  style={{ height: "160px", objectFit: "contain" }}
                />
                <div className="card-body text-center">
                  <h6 className="card-title">{product.Description}</h6>
                  <p className="card-text text-success fw-bold">₹{product.Price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <button className="btn btn-outline-secondary ms-2" onClick={() => scrollBy(900)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default ProductSlider;
