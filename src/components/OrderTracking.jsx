export default function OrderTracking({ status }) {
  const steps = ["Order Placed", "Preparing", "Out for Delivery", "Delivered"];

  return (
    <div className="tracking">
      <h4>Order Tracking</h4>
      <div className="tracking-steps">
        {steps.map((step, index) => (
          <div
            key={step}
            className={index <= status ? "step active" : "step"}
          >
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}
