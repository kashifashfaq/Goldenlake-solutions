import React from 'react';
import { Phone, Mail } from "lucide-react"; // Import Lucide Icons
const FrenchMenu = () => {
  const menuItems = [
    {
      type: 'PAKISTAN',
      title: 'House No 563 Main  Road  Narwala Banglow',
      image: '/fsd-clock.png',
    },
    
  ];

  return (
    <div className="min-h-screen lg:w-9/12 m-auto bg-cover bg-right bg-fixed">
  <div className="container mx-auto py-10">
    {/* Heading */}
    <div className="mb-8 text-start">
      <h1 className="text-4xl text-center md:text-5xl font-semibold text-purple-900">
      Our Location
      </h1>
     
    </div>

    {/* Menu Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 sm:px-6 lg:px-0">
  {menuItems.map((item, index) => (
    <div
      key={index}
      className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-white dark:bg-gray-900"
    >
      {/* Image */}
      <div className="relative h-48 sm:h-56 md:h-60">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover object-bottom"
        />
      </div>

      {/* Card Content */}
      <div className="relative -mt-10 sm:-mt-12 mx-auto w-[90%] sm:w-72 bg-purple-700  text-white p-5 sm:p-6 flex flex-col justify-center rounded-lg shadow-md">
        <p className="text-xs sm:text-sm italic mb-2 text-start">
          {item.type}
        </p>

        <h2 className="text-lg sm:text-xl md:text-sm xl-text-xl font-semibold text-start mb-4">
          {item.title}
        </h2>

        {/* Contact Info */}
        <div className="flex flex-col text-start md:text-sm xl-text-xl  space-y-3 sm:space-y-4 text-sm sm:text-base">
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
            +92 318 2441047
          </p>

          <p className="flex items-center gap-2 md:text-sm xl-text-xl  break-all">
            <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
            goldenlakesolutions@gmail.com
          </p>
        </div>
      </div>
    </div>
  ))}
</div>

    
  </div>
</div>

  );
};

export default FrenchMenu;