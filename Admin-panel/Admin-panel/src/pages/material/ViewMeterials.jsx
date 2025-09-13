import React from "react";
import { FaFilter, FaPen, FaSearch } from "react-icons/fa";

const ViewMaterial = () => {
  return (
    <div className="max-w-7xl mx-auto mt-10">
      {/* Search Bar */}
      <div className="max-w-2xl  rounded-md p-4 mb-6 flex gap-2 items-center">
        <input
          type="text"
          placeholder="Search Name"
          className="flex-1 border rounded-md px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
          <FaSearch />
        </button>
      </div>

      {/* Table Card */}
      <div className="border rounded-md shadow-sm">
        {/* Header */}
        <div className="flex justify-between items-center bg-gray-100 px-6 py-4 border-b">
          <h2 className="text-2xl font-bold">View Material</h2>
          <div className="flex items-center gap-3">
            <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
              <FaFilter />
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Change Status
            </button>
            <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
              Delete
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left text-gray-600 uppercase font-medium">
                <th className="px-6 py-3">
                  <input type="checkbox" />
                </th>
                <th className="px-6 py-3">Material Name</th>
                <th className="px-6 py-3">Order</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr className="border-t">
                <td className="px-6 py-4">
                  <input type="checkbox" />
                </td>
                <td className="px-6 py-4 font-medium">Neil Sims</td>
                <td className="px-6 py-4">1</td>
                <td className="px-6 py-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-md text-xs">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
                    <FaPen size={12} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewMaterial;
