import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import FoodCard from "./components/FoodCard";
import DeliveryEstimator from "./components/DeliveryEstimator";
import OrderTracking from "./components/OrderTracking";
import { foods } from "./data/foods";
import "./App.css";

export default function App() {
  const [selectedFood, setSelectedFood] = useState(null);
  const [trackingStatus, setTrackingStatus] = useState(-1);

  // Fake tracking progress simulation
  useEffect(() => {
    if (trackingStatus >= 0 && trackingStatus < 3) {
      const timer = setTimeout(() => {
        setTrackingStatus(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [trackingStatus]);

  function handleOrder(food) {
    setSelectedFood(food);
    setTrackingStatus(0);
  }

  return (
    <div>
      <Navbar />

      <div className="container">
        <h3>Popular Foods</h3>

        <div className="food-grid">
          {foods.map(food => (
            <FoodCard key={food.id} food={food} onOrder={handleOrder} />
          ))}
        </div>

        <DeliveryEstimator food={selectedFood} />

        {trackingStatus >= 0 && (
          <OrderTracking status={trackingStatus} />
        )}
      </div>
    </div>
  );
}

