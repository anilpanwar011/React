import React, { useState } from "react";
import { AiFillFileText } from "react-icons/ai";
import {
  FaUser, FaPalette, FaTh, FaList, FaBox, FaClipboard,
  FaChevronDown, FaChevronUp, FaSlidersH, FaQuestionCircle, FaChartPie,
  FaLocationArrow,
  FaUserEdit
} from "react-icons/fa";
import { FcFaq } from "react-icons/fc";
import { Link } from "react-router-dom";

const menuItems = [
  {
    title: "Dashboard",
    icon: <FaChartPie />,
    submenu: [],
    path: "/dashboard"
  },
  {
    title: "Users",
    icon: <FaUser />,
    submenu: [
      { title: "View Users", path: "/dashboard/users/view" }
    ],
  },
  {
    title: "Enquirys",
    icon: <FaQuestionCircle />,
    submenu: [
      { title: "Contact Enquirys", path: "/dashboard/enquirys/contact" },
      { title: "Newsletters", path: "/dashboard/enquirys/newsletters" }
    ],
  },
  {
    title: "Colors",
    icon: <FaPalette />,
    submenu: [
      { title: "Add Color", path: "/dashboard/color/add" },
      { title: "View Colors", path: "/dashboard/color/view" }
    ],
  },
  {
    title: "Materials",
    icon: <FaBox />,
    submenu: [
      { title: "Add Materials", path: "/dashboard/material/add" },
      { title: "View Material", path: "/dashboard/material/view" }
    ],
  },
  {
    title: "Parent Categories",
    icon: <FaTh />,
    submenu: [
      { title: "Add Parent Categories", path: "/dashboard/parentcategorys/add" },
      { title: "View Parent Category", path: "/dashboard/parentcategorys/view" }
    ],
  },
  {
    title: "Sub Categories",
    icon: <FaList />,
    submenu: [
      { title: "Add Sub Categories", path: "#" },
      { title: "View Sub Category", path: "#" }
    ],
  },
  {
    title: "Sub Sub Categories",
    icon: <FaList />,
    submenu: [
      { title: "All Sub Sub Categories", path: "#" },
      { title: "Add Sub Sub Category", path: "#" }
    ],
  },
  {
    title: "Products",
    icon: <FaBox />,
    submenu: [
      { title: "All Products", path: "#" },
      { title: "Add Product", path: "#" }
    ],
  },
  {
    title: "Why Choose Us",
    icon: <FaQuestionCircle />,
    submenu: [
      { title: "All Reasons", path: "#" },
      { title: "Add Reason", path: "#" }
    ],
  },
  {
    title: "Orders",
    icon: <FaClipboard />,
    submenu: [
      { title: "All Orders", path: "#" },
      { title: "Track Order", path: "#" }
    ],
  },
  {
    title: "Sliders",
    icon: <FaSlidersH />,
    submenu: [
      { title: "All Sliders", path: "#" },
      { title: "Add Slider", path: "#" }
    ],
  },
  {
    title: "Country",
    icon: <FaLocationArrow  />,
    submenu: [
      { title: "All Countries", path: "#" },
      { title: "Add Country", path: "#" }
    ],
  },
  {
    title: "Testimonials",
    icon: <FaUserEdit />,
    submenu: [
      { title: "All Testimonials", path: "#" },
      { title: "Add Testimonial", path: "#" }
    ],
  },
  {
    title: "Faqs",
    icon: <FcFaq />,
    submenu: [
      { title: "All Faqs", path: "#" },
      { title: "Add Faq", path: "#" }
    ],
  },
  {
    title: "Terms & Conditions",
    icon: <AiFillFileText />,
    submenu: [
     
    ],
  },
];

const Sidebar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (title) => {
    setActiveDropdown((prev) => (prev === title ? null : title));
  };

  return (
    <aside className="w-64 h-screen fixed top-0 left-0 bg-white shadow-lg border-r p-4 overflow-y-auto z-50">
      <div className="mb-6">
      <Link to="/dashboard">
          <img
            src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/company-profile/logo/cccfbdab-3bec-439f-88b9-5694698cd302-1670132652.png"
            alt="Logo"
            className="h-10 object-contain"
          />
        </Link>
        <hr className="my-3" />
      </div>

      <ul className="space-y-2 text-gray-700">
        {menuItems.map((item) => (
          <li key={item.title}>
            <button
              onClick={() => toggleDropdown(item.title)}
              className="w-full flex justify-between items-center px-3 py-2 hover:bg-gray-100 rounded text-left"
            >
              <span className="flex items-center gap-2 font-medium">
                {item.icon}
                {item.title}
              </span>
              {item.submenu.length > 0 && (
                <span>
                  {activeDropdown === item.title ? (
                    <FaChevronUp size={14} />
                  ) : (
                    <FaChevronDown size={14} />
                  )}
                </span>
              )}
            </button>

            {activeDropdown === item.title && item.submenu.length > 0 && (
              <ul className="ml-8 mt-1 space-y-1 text-sm text-gray-600">
                {item.submenu.map((subItem, index) => (
                  <li key={index}>
                    <Link
                      to={subItem.path}
                      className="block px-2 py-1 hover:text-blue-600 transition"
                    >
                      {subItem.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
