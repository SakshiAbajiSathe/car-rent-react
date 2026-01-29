import React from "react";
import { useParams } from "react-router-dom";
import cars from "../data/cars";

const CarDetails = () => {
  const { id } = useParams();
  const car = cars.find((c) => c.id === parseInt(id));

  return (
    <div className="min-h-screen px-6 md:px-16 py-20 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <img
          src={car.image}
          alt={car.name}
          className="rounded-xl h-80 w-full object-cover"
        />

        <h1 className="text-3xl font-bold mt-6 text-black dark:text-white">
          {car.name}
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-300">
          {car.description}
        </p>

        <p className="text-orange-500 text-xl font-bold mt-4">
          ${car.price} / day
        </p>

        <button className="mt-6 bg-orange-500 px-8 py-3 rounded-full text-white font-semibold hover:bg-orange-600">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default CarDetails;
