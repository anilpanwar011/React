"use client";
import React, { useState } from "react";
import Header from "../../commen/Header";
import Sidebar from "../../commen/Sidebar";


const AddColor = () => {
  const [colorName, setColorName] = useState("");
  const [colorCode, setColorCode] = useState("#000000");
  const [order, setOrder] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ colorName, colorCode, order });
  };

  return (
    <>
   
    
    <div className="max-w-xxl mx-auto mt-10 p-6 bg-white shadow rounded-md">
      <h2 className="text-xl font-semibold mb-6 border-b pb-2">Add Colors</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Color Name */}
        <div>
          <label className="block text-gray-700 mb-1">Color Name</label>
          <input
            type="text"
            value={colorName}
            onChange={(e) => setColorName(e.target.value)}
            placeholder="Enter Color Name"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Color Picker */}
        <div>
          <label className="block text-gray-700 mb-1">Color Picker</label>
          <div className="flex items-center space-x-4">
            <input
              type="color"
              value={colorCode}
              onChange={(e) => setColorCode(e.target.value)}
              className="w-12 h-12 border border-gray-300 rounded"
            />
            <span className="text-sm text-gray-600">{colorCode}</span>
          </div>
        </div>

        {/* Order */}
        <div>
          <label className="block text-gray-700 mb-1">Order</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            placeholder="Enter Order"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded shadow transition-all"
        >
          Add Color
        </button>
      </form>
    </div>
    </>
  );
};

export default AddColor;
