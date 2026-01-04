import React from "react";
interface TestimonialCardProps {
  name: string;
  location: string;
  image: string;
  children: React.ReactNode;
}

const TestimonialCard = ({
  name,
  location,
  image,
  children,
}: TestimonialCardProps) => {
  return (
    <div className="bg-gray-300 p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition-all duration-500">
      <div className="flex items-center gap-3">
        <img src={image} alt={name} className="w-12 h-12 rounded-full" />
        <div>
          <p className="text-[20px]">{name}</p>
          <p className="text-[16px] text-gray-500">{location}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 mt-4">
        <img src="./src/assets/img/download (4).svg" alt="" />
        <img src="./src/assets/img/download (4).svg" alt="" />
        <img src="./src/assets/img/download (4).svg" alt="" />
        <img src="./src/assets/img/download (4).svg" alt="" />
        <img src="./src/assets/img/download (4).svg" alt="" />
      </div>
      <p className="text-gray-500 mt-4 font-light text-[16px] max-w-90">
        {children}
      </p>
    </div>
  );
};

export default TestimonialCard;
