import React from "react";
import { FaFilter, FaPen } from "react-icons/fa";

const users = [
  {
    id: 1,
    name: "Neil Sims",
    email: "xyz@gmail.com",
    mobile: "9876543210",
    status: "Active",
  },
  {
    id: 2,
    name: "Neil Sims",
    email: "xyz@gmail.com",
    mobile: "9876543210",
    status: "Deactivate",
  },
];

const ViewUser = () => {
  return (
    <div className="max-w-6xl mx-auto mt-10 border rounded-md shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center bg-gray-100 px-6 py-4 border-b">
        <h2 className="text-2xl font-semibold">Contact Enquirys</h2>
        <div className="flex items-center gap-3">
          <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
            <FaFilter />
          </button>
          <button className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800">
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
          <thead className="bg-gray-50 text-gray-600 uppercase font-medium text-left">
            <tr>
              <th className="px-6 py-3">
                <input type="checkbox" />
              </th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email ID</th>
              <th className="px-6 py-3">Mobile Number</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {users.map((user) => (
              <tr key={user.id} className="border-t">
                <td className="px-6 py-4">
                  <input type="checkbox" />
                </td>
                <td className="px-6 py-4 font-medium">{user.name}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">{user.mobile}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-md text-xs text-white ${
                      user.status === "Active"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
                    <FaPen size={12} />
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

export default ViewUser;
