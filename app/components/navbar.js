"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();

  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (link) => pathname === link;

  return (
    <nav className="bg-white border-b border-gray-300 fixed top-0 left-0 right-0 z-50 shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4 md:px-6 lg:px-8">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <h1 className="text-lg lg:text-2xl font-semibold text-black">
          Golden Lake <span className="text-purple-700">Integrated Solutions </span>
          </h1>
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-gray-700"
        >
          ☰
        </button>

        {/* Menu Wrapper */}
        <div
          className={`${
            isMobileMenuOpen ? "block" : "hidden"
          } md:flex md:items-center
          w-full md:w-auto
          absolute md:relative
          top-full md:top-0 left-0
          bg-white shadow-lg md:shadow-none z-50`}
        >
          <ul className="flex flex-col md:flex-row md:space-x-6 bg-white border md:border-0 rounded-lg p-4 md:p-0">
          <div className="flex items-center">

            {/* Home */}
            <li>
              <Link
                href="/Home"
                className={`px-3 py-2 rounded-md hover:bg-gray-100 ${
                  isActive("/Home")
                    ? "bg-purple-100 text-purple-700"
                    : "text-gray-900"
                }`}
              >
                Home
              </Link>
            </li>
</div>
            {/* Services */}
            <li className="relative">
              <div className="flex items-center">
                <Link
                  href="/services"
                  className={`px-3 py-2 rounded-md hover:bg-gray-100 ${
                    isActive("/services")
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-900"
                  }`}
                >
                  Services
                </Link>
                <ChevronDown
                  className="ml-1 w-4 h-4 cursor-pointer"
                  onClick={() => toggleDropdown("services")}
                />
              </div>

              {activeDropdown === "services" && (
                <div className="absolute mt-2 w-60 bg-white border rounded-md shadow-lg">
                  {[
                    ["Trading & Distribution System", "/services/trading"],
                    ["Manufacturing ERP System", "/services/manufacturing"],
                    ["Supply Chain Management", "/services/supply_chain"],
                    ["Project Management", "/services/project-managment"],
                    ["CRM System", "/services/CRM"],
                    ["NGOs", "/services/Ngo"],
                    ["HR / Payroll", "/services/Payroll"],
                  ].map(([name, link], i) => (
                    <Link
                      key={i}
                      href={link}
                      className={`block px-4 py-2 hover:bg-gray-100 ${
                        isActive(link)
                          ? "bg-purple-100 text-purple-700"
                          : "text-gray-700"
                      }`}
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Industry */}
            <li className="relative">
              <div className="flex items-center">
                <Link
                  href="/industry"
                  className={`px-3 py-2 rounded-md hover:bg-gray-100 ${
                    isActive("/industry")
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-900"
                  }`}
                >
                  Industry
                </Link>
                <ChevronDown
                  className="ml-1 w-4 h-4 cursor-pointer"
                  onClick={() => toggleDropdown("industry")}
                />
              </div>

              {activeDropdown === "industry" && (
                <div className="absolute mt-2 w-56 bg-white border rounded-md shadow-lg">
                  {[
                    ["Trading", "/industry/trading"],
                    ["Manufacturing", "/industry/industry-manufacturing"],
                    ["Food", "/industry/food"],
                    ["Solar", "/industry/solar-power-and-energy-management-systems"],
                    ["Chemical", "/industry/Chemical"],
                    ["Cloud Storage", "/industry/Cloud_Storage"],
                    ["Steel", "/industry/steel"],
                    ["Services", "/industry/services"],
                  ].map(([name, link], i) => (
                    <Link
                      key={i}
                      href={link}
                      className={`block px-4 py-2 hover:bg-gray-100 ${
                        isActive(link)
                          ? "bg-purple-100 text-purple-700"
                          : "text-gray-700"
                      }`}
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Business */}
            <li className="relative">
              <div className="flex items-center">
                <Link
                  href="/Business"
                  className={`px-3 py-2 rounded-md hover:bg-gray-100 ${
                    isActive("/Business")
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-900"
                  }`}
                >
                  Business
                </Link>
                <ChevronDown
                  className="ml-1 w-4 h-4 cursor-pointer"
                  onClick={() => toggleDropdown("business")}
                />
              </div>

              {activeDropdown === "business" && (
                <div className="absolute mt-2 w-64 bg-white border rounded-md shadow-lg">
                  {[
                    ["Accounts & Finance", "/Business/Accounts-And-Finance-Management"],
                    ["Cash Management", "/Business/Cash-Management"],
                    ["Inventory Management", "/Business/inventory-management-system"],
                    ["Purchase Management", "/Business/purchase-management"],
                    ["Accounts Payable", "/Business/Account-payable-system"],
                    ["Sales Management", "/Business/sale-management-system"],
                    ["Fixed Asset Management", "/Business/fixed-asset-management-erp-software"],
                    ["Data Analytics", "/Business/data-analytics-and-reporting"],
                  ].map(([name, link], i) => (
                    <Link
                      key={i}
                      href={link}
                      className={`block px-4 py-2 hover:bg-gray-100 ${
                        isActive(link)
                          ? "bg-purple-100 text-purple-700"
                          : "text-gray-700"
                      }`}
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <div className="flex items-center">

            {/* About */}
            <li>
              <Link
                href="/aboutus"
                className={`px-3 py-2 rounded-md hover:bg-gray-100 ${
                  isActive("/aboutus")
                    ? "bg-purple-100 text-purple-700"
                    : "text-gray-900"
                }`}
              >
                About
              </Link>
            </li>
</div>
<div className="flex items-center">
{/* Contact */}
            <li>
              <Link
                href="/contactus"
                className={`px-3 py-2 rounded-md hover:bg-gray-100 ${
                  isActive("/contactus")
                    ? "bg-purple-100 text-purple-700"
                    : "text-gray-900"
                }`}
              >
                Contact
              </Link>
            </li>
            </div>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;