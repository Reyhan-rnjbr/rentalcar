import React from "react";
import axios from "../api/api/axios";
import { useEffect, useState } from "react";

interface CarsType {
  _id: number;
  owner: number;
  brand: string;
  model: string;
  image: string;
  year: number;
  category: string;
  seating_capacity: number;
  fuel_type: string;
  transmission: string;
  pricePerDay: number;
  location: string;
  description: string;
  isAvaliable: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const Cards = () => {
  const [post, setPost] = useState<CarsType[]>([]);

  const getPost = async () => {
    const { data } = await axios("/api/user/cars", {});
    setPost(data.cars);
  };

  useEffect(() => {
    getPost();
  }, []);

  return (
    <div className="flex flex-col px-8 gap-6 py-5">
      <div className="flex flex-col justify-center items-center text-center">
        <h1 className="text-[36px] font-semibold">Featured Vehicles</h1>
        <p className="text-[14px] text-gray-400">
          Explore our selection of premium vehicles available for your next
          adventure.
        </p>
      </div>

      {post.slice(0, 6).map((item) => (
        <div className="flex flex-col mb-[5px] rounded-2xl overflow-auto  shadow-2xl">
          <div className="relative overflow-hidden">
            <img src={item.image} alt="" />
            <span className="absolute top-4 left-4 bg-[#2563eb] rounded-full text-white text-xs px-2.5 py-1 ">
              Available Now
            </span>
            <div className="absolute bottom-4 right-4 bg-black px-3 py-2 rounded-lg flex items-center gap-1">
              <span className="font-semibold text-white">$300</span>
              <span className="text-sm text-[#fffc]">/ day</span>
            </div>
          </div>
          <div className="flex flex-col pt-3">
            <span className="font-medium pl-5">{item.brand}</span>
            <span className="pl-5">suv.2006</span>
            <div className="grid grid-cols-2 gap-1 p-5">
              <div className="flex items-center gap-2">
                <img src="./src/assets/img/download.svg" alt="" />
                <span className="text-[14px] text-gray-400">4 seats</span>
              </div>
              <div className="flex items-center gap-2 ">
                <img src="./src/assets/img/fuel_icon-DWuUSXt8.svg" alt="" />
                <span className="text-[14px] text-gray-400">Hybrid</span>
              </div>
              <div className="flex items-center gap-2 ">
                <img src="./src/assets/img/download (1).svg" alt="" />
                <span className="text-[14px] text-gray-400">
                  Semi-Automatic
                </span>
              </div>
              <div className="flex items-center gap-2 ">
                <img src="./src/assets/img/download (2).svg" alt="" />
                <span className="text-[14px] text-gray-400">New York</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
