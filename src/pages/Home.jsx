import React from "react";
import "./Home.css";
import Secure from "../assets/icons/shield.svg"
import clock from "../assets/icons/clock.svg"
import express from "../assets/icons/express-delivery.svg"

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Good Choices <br /><span>Greate Prices</span></h1>
          <p> Everything you need, <br /> delivered to your door. </p>
          <div className="hero-buttons">
            <button className="shop-btn"> Shop Now → </button>
            <button className="deal-btn">Explore Deals</button>
          </div>

          {/* Hero Benefits */}
          <div className="hero-benefits">
            <div className="benefit-item">
              <img src={Secure} alt="Secure Payment" />
              <p>100% Secure Payments</p>
            </div>
            <div className="benefit-item">
              <img src={clock} alt="Easy Returns" />
              <p>7 Days Easy Returns</p>
            </div>
            <div className="benefit-item">
              <img src={express} alt="Fast & Free Delivery" />
              <p>Fast & Free Delivery</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  )
}
export default Home