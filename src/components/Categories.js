import React from "react";

const Categories = () => {
  const categories = ["Bath & Body", "Skin Care", "Hair Care", "Home Decor"];

  return (
    <section className="section" id="categories">
      <h2>Categories</h2>
      <div className="categories-grid">
        {categories.map((category, index) => (
          <div key={index} className="category-card">
            <h3>{category}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
