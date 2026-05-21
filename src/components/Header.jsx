import React from "react";

function Header() {
  return (
    <div className="px-20 py-10 ">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Trafalgar</h1>

        <div className="flex gap-8 text-gray-400">
          <p className="font-semibold text-black">Home</p>
          <p>Find a doctor</p>
          <p>Apps</p>
          <p>Testimonials</p>
          <p>About us</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-20">
        <div className="w-[450px]">
          <h1 className="text-5xl font-bold leading-tight">
            Virtual healthcare for you
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Trafalgar provides progressive and affordable healthcare
            accessible on mobile and online for everyone
          </p>

          <button className="px-8 py-4 mt-8 text-white bg-blue-500 rounded-full">
            Consult today
          </button>
        </div>

        <img
          src="image.png"
          alt=""
          className="w-[500px]"
        />
      </div>
    </div>
  );
}

export default Header;