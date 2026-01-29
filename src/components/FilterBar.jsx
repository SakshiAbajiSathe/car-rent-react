import React from "react";
const FilterBar = ({ setType, setPrice }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
      <select
        onChange={(e) => setType(e.target.value)}
        className="border p-3 rounded-lg"
      >
        <option value="">All Types</option>
        <option value="Luxury">Luxury</option>
        <option value="Economy">Economy</option>
      </select>

      <select
        onChange={(e) => setPrice(e.target.value)}
        className="border p-3 rounded-lg"
      >
        <option value="">Any Price</option>
        <option value="50">Below $50</option>
        <option value="70">Below $70</option>
        <option value="100">Below $100</option>
      </select>
    </div>
  );
};

export default FilterBar;
