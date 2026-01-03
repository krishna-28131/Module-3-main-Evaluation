import { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";
import { useNavigate } from "react-router-dom";

export default function RestaurantCard({ restaurant, admin }) {
  const { deleteRestaurant } = useContext(RestaurantContext);
  const navigate = useNavigate();

  return (
    <div style={{ border: "1px solid black", padding: 10, margin: 10 }}>
      <img src={restaurant.image} width={200} alt={restaurant.restaurantName} />
      <h3>{restaurant.restaurantName}</h3>
      <p>{restaurant.address}</p>
      <p>{restaurant.type}</p>
      <p>Parking: {restaurant.parkingLot}</p>
      {admin && (
        <>
          <button onClick={() => navigate(`/admin/restaurants/update/${restaurant.restaurantID}`)}>
            Update
          </button>
          <button onClick={() => deleteRestaurant(restaurant.restaurantID)}>Delete</button>
        </>
      )}
    </div>
  );
}
