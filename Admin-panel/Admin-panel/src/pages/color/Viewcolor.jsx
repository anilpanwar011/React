"use client";
import React from "react";
import { FaFilter, FaEdit } from "react-icons/fa";


const colors = [
  {
    id: 1,
    name: "Red",
    code: "#er33rv",
    order: 1,
    status: "Active",
  },
];

const ViewColors = () => {
  return (
    <>
   
   
    <div className="max-w-xxl mx-auto mt-10 p-6 bg-white shadow rounded-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">View Color</h2>
        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
            <FaFilter className="mr-1" /> 
          </button>
          <button className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700">
            Change Status
          </button>
          <button className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700">
            Delete
          </button>
        </div>
      </div>

      <table className="w-full border text-sm text-left">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-4 py-2">
              <input type="checkbox" />
            </th>
            <th className="px-4 py-2 font-medium">Color Name</th>
            <th className="px-4 py-2 font-medium">Code</th>
            <th className="px-4 py-2 font-medium">Order</th>
            <th className="px-4 py-2 font-medium">Status</th>
            <th className="px-4 py-2 font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {colors.map((color) => (
            <tr key={color.id} className="border-b">
              <td className="px-4 py-2">
                <input type="checkbox" />
              </td>
              <td className="px-4 py-2">{color.name}</td>
              <td className="px-4 py-2">{color.code}</td>
              <td className="px-4 py-2">{color.order}</td>
              <td className="px-4 py-2">
                <span className="bg-green-600 text-white px-3 py-1 rounded text-xs">
                  {color.status}
                </span>
              </td>
              <td className="px-4 py-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded">
                  <FaEdit />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
};

export default ViewColors;
