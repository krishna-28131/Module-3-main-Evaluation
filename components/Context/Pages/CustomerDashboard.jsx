import { useContext, useState } from "react";
import { RestaurantContext } from "../context/RestaurantContext";
import RestaurantCard from "../components/RestaurantCard";
import Navbar from "../components/Navbar";
import Filters from "../components/Filters";

export default function CustomerDashboard() {
  const { restaurants } = useContext(RestaurantContext);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [parkingFilter, setParkingFilter] = useState("");

  const filtered = restaurants.filter((r) => {
    return (
      r.restaurantName.toLowerCase().includes(search.toLowerCase()) ||
      r.address.toLowerCase().includes(search.toLowerCase())
    )
      && (typeFilter ? r.type === typeFilter : true)
      && (parkingFilter ? r.parkingLot === parkingFilter : true);
  });

  return (
    <div>
      <Navbar onSearch={setSearch} />
      <h1>Customer Dashboard</h1>
      <Filters onTypeChange={setTypeFilter} onParkingChange={setParkingFilter} />

      <div>
        {filtered.map((r) => (
          <RestaurantCard key={r.restaurantID} restaurant={r} admin={false} />
        ))}
      </div>
    </div>
  );
}
