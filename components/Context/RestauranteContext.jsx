import { createContext, useState, useEffect } from "react";

export const RestaurantContext = createContext();

export const RestaurantProvider = ({ children }) => {
  const [restaurants, setRestaurants] = useState(
    JSON.parse(localStorage.getItem("evalData")) || []
  );

  useEffect(() => {
    localStorage.setItem("evalData", JSON.stringify(restaurants));
  }, [restaurants]);

  const addRestaurant = (rest) => {
    setRestaurants([...restaurants, { ...rest, restaurantID: Date.now() }]);
    alert("Restaurant added successfully");
  };

  const updateRestaurant = (updated) => {
    if (confirm("Are you sure you want to update?")) {
      setRestaurants(
        restaurants.map((r) =>
          r.restaurantID === updated.restaurantID ? updated : r
        )
      );
      alert("Restaurant updated successfully");
    }
  };

  const deleteRestaurant = (id) => {
    if (confirm("Are you sure you want to delete?")) {
      setRestaurants(restaurants.filter((r) => r.restaurantID !== id));
      alert("Restaurant deleted successfully");
    }
  };

  return (
    <RestaurantContext.Provider
      value={{ restaurants, addRestaurant, updateRestaurant, deleteRestaurant }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};
