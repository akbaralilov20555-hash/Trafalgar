import React from "react";
//Komiljon
export default function Our() {
  const services = [
    {
      icon: "🔍",
      title: "Search doctor",
      desc: "Choose your doctor from thousands of specialists.",
    },
    {
      icon: "💊",
      title: "Online pharmacy",
      desc: "Buy medicine online with fast delivery.",
    },
    {
      icon: "📋",
      title: "Consultation",
      desc: "Consult with professional doctors.",
    },
    {
      icon: "📄",
      title: "Details info",
      desc: "Access medical records and reports.",
    },
    {
      icon: "🚑",
      title: "Emergency care",
      desc: "24/7 emergency support service.",
    },
    {
      icon: "✅",
      title: "Tracking",
      desc: "Track your health status easily.",
    },
  ];

  return (
    <section className="bg-[#f9fbff] py-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5">

        {/* Title */}
        <div className="text-center">
          <h1 className="text-5xl font-bold">
            Our Services
          </h1>

          <div className="w-16 h-1 bg-blue-500 mx-auto mt-4"></div>

          <p className="text-gray-500 mt-5">
            We provide best healthcare services
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {services.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl">
                {item.icon}
              </div>

              <h2 className="text-2xl font-bold mt-6">
                {item.title}
              </h2>

              <p className="text-gray-500 mt-4">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-14">
          <button className="px-10 py-3 border-2 border-blue-500 text-blue-500 rounded-full hover:bg-blue-500 hover:text-white duration-300">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}