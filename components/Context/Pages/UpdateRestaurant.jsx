import { useContext, useState, useEffect } from "react";
import { RestaurantContext } from "../context/RestaurantContext";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateRestaurant() {
  const { restaurants, updateRestaurant } = useContext(RestaurantContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const rest = restaurants.find((r) => r.restaurantID === Number(id));
    if (rest) setForm(rest);
  }, [id, restaurants]);

  if (!form) return <p>No restaurant selected</p>;

  const handleUpdate = (e) => {
    e.preventDefault();
    updateRestaurant(form);
    navigate("/admin/dashboard");
  };

  return (
    <div>
      <h1>Update Restaurant</h1>
      <form onSubmit={handleUpdate}>
        <input value={form.restaurantName} onChange={(e) => setForm({ ...form, restaurantName: e.target.value })} />
        <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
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
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

