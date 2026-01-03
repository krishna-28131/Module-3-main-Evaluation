export default function Filters({ onTypeChange, onParkingChange }) {
  return (
    <div>
      <select onChange={(e) => onTypeChange(e.target.value)}>
        <option value="">All Types</option>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>
      <select onChange={(e) => onParkingChange(e.target.value)}>
        <option value="">All Parking</option>
        <option>Yes</option>
        <option>No</option>
      </select>
    </div>
  );
}

