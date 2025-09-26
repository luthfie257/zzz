import React from "react";

const BestSellers = () => {
  const products = [
    "Soothing Lemon Bath Bomb",
    "Brightening Serum",
    "Love Shampoo Combo",
    "Glass Terrarium",
  ];

  return (
    <section className="section" id="products">
      <h2>Best Sellers</h2>
      <div className="products-grid">
        {products.map((product, index) => (
          <div key={index} className="product-card">
            <h4>{product}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSellers;
