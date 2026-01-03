import { useContext, useState } from "react";
import { RestaurantContext } from "../context/RestaurantContext";
import RestaurantCard from "../components/RestaurantCard";
import Navbar from "../components/Navbar";
import Filters from "../components/Filters";

export default function AdminDashboard() {
  const { restaurants, addRestaurant } = useContext(RestaurantContext);
  const [form, setForm] = useState({
    restaurantName: "",
    address: "",
    type: "Rajasthani",
    parkingLot: "Yes",
    image: "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg",
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [parkingFilter, setParkingFilter] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.restaurantName || !form.address) {
      alert("Fill all fields");
      return;
    }
    addRestaurant(form);
    setForm({ ...form, restaurantName: "", address: "" });
  };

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
      <h1>Admin Dashboard</h1>

      <form onSubmit={handleAdd}>
        <input placeholder="Restaurant Name" value={form.restaurantName} onChange={(e) => setForm({ ...form, restaurantName: e.target.value })} />
        <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option>Rajasthani</option>
          <option>Gujarati</option>
          <option>Mughlai</option>
          <option>Jain</option>
          <option>Thai</option>
          <option>North Indian</option>
          <option>South Indian</option>
        </select>
        <select value={form.parkingLot} onChange={(e) => setForm({ ...form, parkingLot: e.target.value })}>
          <option>Yes</option>
          <option>No</option>
        </select>
        <button type="submit">Add Restaurant</button>
      </form>

      <Filters onTypeChange={setTypeFilter} onParkingChange={setParkingFilter} />

      <div>
        {filtered.map((r) => (
          <RestaurantCard key={r.restaurantID} restaurant={r} admin={true} />
        ))}
      </div>
    </div>
  );
}
