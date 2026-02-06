export default function DeliveryEstimator({ food }) {
  if (!food) return <p>Select food to see delivery time</p>;

  return (
    <div className="estimator">
      <h4>Delivery Estimate</h4>
      <p>Your {food.name} will arrive in approx</p>
      <h2>{food.time} mins</h2>
    </div>
  );
}
