import React from "react";
// import Navbar from "../components/Navbar";
// import CarCard from "../components/CarCard";
// import Footer from "../components/Footer";

// const cars = [
//   {
//     id: 1,
//     name: "BMW X5",
//     price: "$80",
//     image: "https://images.unsplash.com/photo-1617531653520-4893fdd7c13a",
//   },
//   {
//     id: 2,
//     name: "Audi A6",
//     price: "$70",
//     image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9",
//   },
//   {
//     id: 3,
//     name: "Toyota Corolla",
//     price: "$40",
//     image: "https://images.unsplash.com/photo-1549924231-f129b911e442",
//   },
// ];

// const Home = () => {
//   return (
//     <>
//       <Navbar />

//       {/* HERO */}
//       <section
//         className="min-h-screen flex items-center justify-center text-white relative"
//         style={{
//           backgroundImage:
//             "linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="text-center px-4 mt-20">
//           <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//             Find Your <span className="text-orange-500">Perfect Ride</span>
//           </h1>

//           <p className="mt-6 text-lg md:text-xl text-gray-200">
//             Luxury • Comfort • Best Prices
//           </p>

//           <div className="mt-8 flex justify-center gap-4">
//             <button className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full text-lg font-semibold shadow-xl transition transform hover:scale-105">
//               Book Now
//             </button>

//             <button className="border border-white px-8 py-3 rounded-full text-lg hover:bg-white hover:text-black transition">
//               View Cars
//             </button>
//           </div>

//           {/* BOOKING CARD */}
//           <div className="mt-14 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 text-black">
//             <input
//               type="text"
//               placeholder="Pickup Location"
//               className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//             />
//             <input
//               type="date"
//               className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//             />
//             <input
//               type="date"
//               className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//             />
//             <button className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition">
//               Search
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* CARS */}
//       <section className="px-6 md:px-16 py-20 bg-gray-100">
//         <h2 className="text-3xl font-bold text-center">
//           Popular <span className="text-orange-500">Cars</span>
//         </h2>

//         <div className="grid gap-10 mt-14 sm:grid-cols-2 lg:grid-cols-3">
//           {cars.map((car) => (
//             <CarCard key={car.id} car={car} />
//           ))}
//         </div>
//       </section>

//       <Footer />
//     </>
//   );
// };

// export default Home;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CarCard from "../components/CarCard";
import FilterBar from "../components/FilterBar";
import Footer from "../components/Footer";
import carsData from "../data/cars";

const Home = () => {
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const filteredCars = carsData.filter((car) => {
    return (
      (type === "" || car.type === type) &&
      (price === "" || car.price <= price)
    );
  });

  return (
    <>
      <Navbar />

      <section className="px-6 md:px-16 py-20 bg-gray-100 dark:bg-gray-900">
        <h2 className="text-3xl font-bold text-center text-black dark:text-white">
          Browse Cars
        </h2>

        <FilterBar setType={setType} setPrice={setPrice} />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onClick={() => navigate(`/cars/${car.id}`)}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
