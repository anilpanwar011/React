import React from "react";

const AddMaterial = () => {
  return (
    <div className="max-w-7xl mx-auto mt-10 border rounded-md shadow-sm">
      <div className="bg-gray-100 px-6 py-4 border-b">
        <h2 className="text-2xl font-semibold">Add Material</h2>
      </div>
      <form className="p-6 space-y-6">
        <div>
          <label className="block font-medium mb-1">Category Name</label>
          <input
            type="text"
            placeholder="Material Name"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Order</label>
          <input
            type="text"
            placeholder="Order"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <button
            type="submit"
            className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition"
          >
            Add Material
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMaterial;
