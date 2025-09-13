import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div>
      

<nav className="bg-black border-gray-200 dark:bg-gray-900">
    <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
        <a href="https://flowbite.com" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src="https://www.wscubetech.com/images/ws-cube-white-logo.svg" className="h-8" alt="Flowbite Logo" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white text-white">Wscube Tech</span>
        </a>
        
    </div>
</nav>
<nav className="bg-green-100
 dark:bg-gray-700">
    <div className="max-w-screen-xl px-4 py-3 mx-auto ">
        <div className="flex items-center">
            <ul className="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
                <li className="text-gray-900 dark:text-white hover:underline" aria-current="page"> 
                    <Link to={"/"}>Home</Link> 
                </li>

                <li className="text-gray-900 dark:text-white hover:underline">
                    <Link to={"/about"}>About</Link>
                </li>

                <li className="text-gray-900 dark:text-white hover:underline">
                    <Link to={"/gallery"}>Gallery</Link>
                </li>

                <li className="text-gray-900 dark:text-white hover:underline">
                    <Link to={"/content"}>Content</Link>
                </li>

            </ul>
        </div>
    </div>
</nav>

    </div>
  )
}
