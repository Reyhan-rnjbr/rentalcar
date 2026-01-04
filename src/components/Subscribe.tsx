import React from "react";

function Subscribe() {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-2 mt-18">
      <h1 className="font-semibold text-[24px]">Never Miss a Deal!</h1>
      <p className="pb-8 text-gray-500 text-[16px]">
        Subscribe to get the latest offers, new arrivals, and exclusive
        discounts
      </p>
      <form
        action=""
        className="flex items-center justify-between w-full max-w-2xl p-8"
      >
        <input
          type="text"
          className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"
          placeholder="Enter your email id"
        />
        <button
          className="px-4 h-full bg-[#0558FE] text-white transition-all cursor-pointer rounded-l-none rounded-md "
          type="submit"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}

export default Subscribe;
