import React from "react";
import { FaEdit, FaFilter } from "react-icons/fa";

const categories = [
  {
    id: 1,
    name: "Neil Sims",
    image: "https://packshifts.in/images/iso.png", 
    order: 1,
    status: "active",
  },
  {
    id: 2,
    name: "Neil Sims",
    image: "https://packshifts.in/images/iso.png",
    order: 1,
    status: "inactive",
  },
];

const ViewCategory = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 border rounded shadow bg-white mt-9">
      {/* Header */}
      <div className="flex items-center justify-between bg-gray-100 p-4 rounded-t">
        <h2 className="text-2xl font-bold">View Category</h2>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 text-white px-3 py-1 rounded flex items-center space-x-1 hover:bg-blue-700">
            <FaFilter />
          </button>
          <button className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700">
            Change Status
          </button>
          <button className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700">
            Delete
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-4">
        <table className="min-w-full text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">
                <input type="checkbox" />
              </th>
              <th className="p-3">Name</th>
              <th className="p-3">Image</th>
              <th className="p-3">Order</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-t">
                <td className="p-3">
                  <input type="checkbox" />
                </td>
                <td className="p-3 font-medium">{cat.name}</td>
                <td className="p-3">
                  <img
                    src={cat.image}
                    alt="category"
                    className="w-10 h-10 object-cover rounded-full"
                  />
                </td>
                <td className="p-3">{cat.order}</td>
                <td className="p-3">
                  {cat.status === "active" ? (
                    <span className="bg-green-500 text-white px-3 py-1 rounded text-sm">
                      Active
                    </span>
                  ) : (
                    <span className="bg-red-400 text-white px-3 py-1 rounded text-sm">
                      Deactive
                    </span>
                  )}
                </td>
                <td className="p-3">
                  <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
                    <FaEdit />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewCategory;
