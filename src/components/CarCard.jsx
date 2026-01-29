import React from "react";
const CarCard = ({ car }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-3">
      <img
        src={car.image}
        alt={car.name}
        className="h-52 w-full object-cover rounded-t-2xl"
      />

      <div className="p-6 text-center">
        <h3 className="text-xl font-bold">{car.name}</h3>
        <p className="text-orange-500 font-semibold mt-2">
          {car.price} / day
        </p>

        <button className="mt-5 bg-black text-white px-8 py-2 rounded-full hover:bg-gray-800 transition">
          Rent Now
        </button>
      </div>
    </div>
  );
};

export default CarCard;
