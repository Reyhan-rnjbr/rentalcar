import React from "react";

function PreFooter() {
  return (
    <div className="flex items-start flex-col gap-3 pl-5 mt-18">
      <img src="./src/assets/img/logo.svg" alt="" className="h-8 " />
      <p className="mt-3 max-w-80 text-[14px] text-gray-500">
        Premium car rental service with a wide selection of luxury and everyday
        vehicles for all your driving needs.
      </p>
      <div className="flex items-center gap-3 mt-6">
        <img
          src="./src/assets/img/download (5).svg"
          alt=""
          className="w-5 h-5"
        />
        <img
          src="./src/assets/img/download (6).svg"
          alt=""
          className="w-5 h-5"
        />
        <img
          src="./src/assets/img/download (7).svg"
          alt=""
          className="w-5 h-5"
        />
        <img
          src="./src/assets/img/download (8).svg"
          alt=""
          className="w-5 h-5"
        />
      </div>
      <div className="flex flex-wrap justify-between w-1/2 gap-8">
        <h2 className="font-medium text-gray-800 uppercase text-[16px]">Quick Links</h2>
        <ul className="mt-3 flex flex-col gap-1.5">
            <li className="text-[14px] text-gray-500">Home</li>
            <li className="text-[14px] text-gray-500">Browse Cars</li>
            <li className="text-[14px] text-gray-500">List Your Car</li>
            <li className="text-[14px] text-gray-500">About Us</li>
        </ul>
        <div>
            <h2 className="font-medium text-gray-800 uppercase text-[16px]">Resources</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
                <li className="text-[14px] text-gray-500">Help Center</li>
                <li className="text-[14px] text-gray-500">Terms of Service</li>
                <li className="text-[14px] text-gray-500">Privacy Policy</li>
                <li className="text-[14px] text-gray-500">Insurance</li>
            </ul>
        </div>
        <div>
            <h2 className="font-medium text-gray-800 uppercase text-[16px]">Contact</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
                <li className="text-[14px] text-gray-500">1234 Luxury Drive</li>
                <li className="text-[14px] text-gray-500">San Francisco, CA 94107</li>
                <li className="text-[14px] text-gray-500">+1 234 567890</li>
                <li className="text-[14px] text-gray-500">info@example.com</li>
            </ul>
        </div>
        <div>
            <hr className="border-t-2 border-gray-400 mt-5 "/>
        </div>
      </div>
    </div>
  );
}

export default PreFooter;
