"use client";
import { useState } from "react";
import Image from "next/image";

const imgAe3608F936Df4Ae297C2053Cd946Fa7D1 = "https://www.figma.com/api/mcp/asset/4a7f08db-805e-46d8-9f6a-16f45bd23c12";
const imgPhoneCall = "https://www.figma.com/api/mcp/asset/ed31d5c3-5c05-478a-b52d-07865ce3e82a";
const imgCarty = "https://www.figma.com/api/mcp/asset/cd652a2d-496c-4665-ae71-67825206dffa";
const imgVector = "https://www.figma.com/api/mcp/asset/b4f66e66-6e5b-45ed-b6da-5dc44a28bcf8";
const imgUser = "https://www.figma.com/api/mcp/asset/18c41478-f0ba-4432-96b3-2c64816fd536";
const imgSearch = "https://www.figma.com/api/mcp/asset/5c460339-5fdd-4ceb-a474-791c0a28625f";
const imgVector1 = "https://www.figma.com/api/mcp/asset/85273ffa-ecc3-44a1-be90-141d1314af4b";
const imgGroup = "https://www.figma.com/api/mcp/asset/1140cad9-db6c-40f4-91e0-7c0bda92d0cf";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/e024b4a8-2db5-4918-b0e3-9504d5ef641c";
const imgVector7 = "https://www.figma.com/api/mcp/asset/ff9a6e7b-1143-46fb-bec1-1f478579ae0f";
const imgAsterisk = "https://www.figma.com/api/mcp/asset/f718ba84-3e64-45f1-88d7-232bc7f4663f";
const imgTags = "https://www.figma.com/api/mcp/asset/02e35a61-e6c2-472e-842b-a29d1263df67";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex-shrink-0">
            <Image src={imgAe3608F936Df4Ae297C2053Cd946Fa7D1} alt="Logo" width={150} height={50} />
          </div>
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for products"
                  className="bg-white border border-gray-300 rounded-full py-2 px-4 pl-10 w-96"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Image src={imgSearch} alt="Search" width={20} height={20} />
                </div>
              </div>
              <a href="#" className="text-gray-600 hover:text-blue-500">
                <Image src={imgCarty} alt="Cart" width={24} height={24} />
              </a>
              <div className="flex items-center space-x-1">
                <a href="#" className="text-gray-600 hover:text-blue-500">
                  EN
                </a>
                <Image src={imgVector} alt="Dropdown" width={12} height={12} />
              </div>
              <a href="#" className="flex items-center text-gray-600 hover:text-blue-500">
                <Image src={imgUser} alt="User" width={24} height={24} />
                <span className="ml-2">My Account</span>
              </a>
              <div className="flex items-center space-x-2">
                <Image src={imgPhoneCall} alt="Phone" width={24} height={24} />
                <div>
                  <p className="text-sm">Sales & Service Support</p>
                  <p className="text-lg font-bold">021 3441122</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search for products"
                className="bg-white border border-gray-300 rounded-full py-2 px-4 pl-10 w-full"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Image src={imgSearch} alt="Search" width={20} height={20} />
              </div>
            </div>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">Beauty Care</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">Sports Nutrition</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">Nutrition Supplements</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">Home Healthcare</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">Mother & Baby Care</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">Personal Care</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">Medicines</a>
            <a href="#" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">
              <Image src={imgAsterisk} alt="Brands" width={20} height={20} />
              <span className="ml-2">Shop by brands</span>
            </a>
            <a href="#" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-500">
              <Image src={imgTags} alt="Offers" width={20} height={20} />
              <span className="ml-2">OFFERS</span>
            </a>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center px-5">
              <a href="#" className="flex items-center text-gray-600 hover:text-blue-500">
                <Image src={imgUser} alt="User" width={24} height={24} />
                <span className="ml-2">My Account</span>
              </a>
            </div>
            <div className="mt-3 px-5 flex items-center space-x-2">
              <Image src={imgPhoneCall} alt="Phone" width={24} height={24} />
              <div>
                <p className="text-sm">Sales & Service Support</p>
                <p className="text-lg font-bold">021 3441122</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-blue-800">
        <div className="max-w-7xl mx-auto py-2 px-4 sm:px-6 lg:px-8 text-white text-center">
          For better Shopping Experience, <span className="font-bold">download the App Now!</span>
        </div>
      </div>

      <div className="bg-blue-600 hidden md:block">
        <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 text-white font-bold">
            <a href="#" className="hover:underline">Beauty Care</a>
            <a href="#" className="hover:underline">Sports Nutrition</a>
            <a href="#" className="hover:underline">Nutrition Supplements</a>
            <a href="#" className="hover:underline">Home Healthcare</a>
            <a href="#" className="hover:underline">Mother & Baby Care</a>
            <a href="#" className="hover:underline">Personal Care</a>
            <a href="#" className="hover:underline">Medicines</a>
            <a href="#" className="flex items-center hover:underline">
              <Image src={imgAsterisk} alt="Brands" width={20} height={20} className="filter invert" />
              <span className="ml-2">Shop by brands</span>
            </a>
            <a href="#" className="flex items-center hover:underline">
              <Image src={imgTags} alt="Offers" width={20} height={20} className="filter invert" />
              <span className="ml-2">OFFERS</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}