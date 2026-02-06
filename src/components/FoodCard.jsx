export default function FoodCard({ food, onOrder }) {
  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />
      <h4>{food.name}</h4>
      <p>₹{food.price}</p>
      <p>⏱ {food.time} mins</p>
      <button onClick={() => onOrder(food)}>Order Now</button>
    </div>
  );
}
