import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import NaturalProducts from "./components/NaturalProducts";
import BestSellers from "./components/BestSellers";
import Mission from "./components/Mission";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Categories />
      <NaturalProducts />
      <BestSellers />
      <Mission />
      <Footer />
    </div>
  );
}

export default App;
