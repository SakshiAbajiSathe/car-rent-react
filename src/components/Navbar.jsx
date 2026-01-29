    import React from "react";
//     const Navbar = () => {
//   return (
//     <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-md text-white px-6 md:px-16 py-4 flex justify-between items-center">
//       <h1 className="text-2xl font-bold tracking-wide">
//         Car<span className="text-orange-500">Rent</span>
//       </h1>

//       <ul className="hidden md:flex gap-10 text-sm font-medium">
//         <li className="hover:text-orange-400 transition cursor-pointer">Home</li>
//         <li className="hover:text-orange-400 transition cursor-pointer">Cars</li>
//         <li className="hover:text-orange-400 transition cursor-pointer">About</li>
//         <li className="hover:text-orange-400 transition cursor-pointer">Contact</li>
//       </ul>

//       <button className="bg-orange-500 hover:bg-orange-600 transition px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
//         Login
//       </button>
//     </nav>
//   );
// };

// export default Navbar;

import { useState } from "react";
import { Moon, Sun, Menu } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-black/70 backdrop-blur text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Car<span className="text-orange-500">Rent</span></h1>

      <div className="flex items-center gap-4">
        <button onClick={() => {
          document.documentElement.classList.toggle("dark");
          setDark(!dark);
        }}>
          {dark ? <Sun /> : <Moon />}
        </button>

        <Menu className="md:hidden" onClick={() => setOpen(!open)} />
      </div>

      {open && (
        <div className="absolute top-16 right-6 bg-black rounded-xl p-4 space-y-3 md:hidden">
          <p>Home</p>
          <p>Cars</p>
          <p>Login</p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
