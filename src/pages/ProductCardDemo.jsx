import React from "react";
import ProductCard from "../components/ProductCard";
import { testProducts, simpleTestProducts } from "../data/testProducts";
import { Navbar, Footer } from "../components";

const ProductCardDemo = () => {
  return (
    <>
      <Navbar />
      <div className="container-fluid py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          {/* Header Section */}
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h1 className="display-4 mb-3">Enhanced Product Card UI</h1>
              <p className="lead text-muted">
                Modern, responsive product cards with variant selection, stock management, and accessibility features
              </p>
            </div>
          </div>

        
          <div className="row g-4 mb-5">
            {testProducts.map((product) => (
              <div key={product.id} className="col-lg-4 col-md-6 col-sm-12">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Simple Products Section */}
          <div className="row mb-4">
            <div className="col-12">
              <h2 className="mb-4">Simple Products</h2>
              <p className="text-muted mb-4">
                Products without variants
              </p>
            </div>
          </div>

          <div className="row g-4 mb-5">
            {simpleTestProducts.map((product) => (
              <div key={product.id} className="col-lg-4 col-md-6 col-sm-12">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

       
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductCardDemo; 