import React, { useState, useRef, useEffect } from "react";
import { CiSearch } from "react-icons/ci";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Filter = ({ onFilterChange, filters }) => {
  const collections = ["Native Integration", "Webview", "Hybrid"];
  const categories = [
    "Reviews",
    "Payment Services",
    "Search",
    "Analytics",
    "Video",
    "Push",
    "Attribution",
    "EDD",
    "Post Order",
    "Ads",
    "Customer Support",
    "Size Chart",
    "Rewards",
    "Image Search",
    "Product Recommendations",
    "Subscriptions",
    "OTP",
    "Returns",
  ];
  const planOptions = ["Pro Plan", "Enterprise"]; // State to control the Plan filter dropdown

  const [isPlanOpen, setIsPlanOpen] = useState(false);
  const [planSearchQuery, setPlanSearchQuery] = useState(""); // Create a ref for the plan search input

  const planSearchRef = useRef(null);

  const handlePlanToggle = () => setIsPlanOpen(!isPlanOpen); // Use useEffect to focus the search input when the dropdown opens

  useEffect(() => {
    if (isPlanOpen && planSearchRef.current) {
      planSearchRef.current.focus();
    }
  }, [isPlanOpen]);

  const filteredPlanOptions = planOptions.filter((option) =>
    option.toLowerCase().includes(planSearchQuery.toLowerCase())
  );

  const handleChange = (type, value) => {
    onFilterChange(type, value);
  };

  return (
    <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* 1. Collections Checkboxes */}{" "}
      <div className="mb-6">
        <h4 className="font-semibold text-lg mb-2">Collections</h4>{" "}
        {collections.map((item) => (
          <div key={item} className="flex items-center mb-2">
            {" "}
            <input
              type="checkbox"
              checked={filters.collections.includes(item)}
              onChange={() => handleChange("collections", item)}
              className="mr-2"
            />
            <label className="text-gray-700 text-sm">{item}</label> {" "}
          </div>
        ))}{" "}
      </div>
      {/* 2. Categories Checkboxes */}{" "}
      <div className="mb-6">
        <h4 className="font-semibold text-lg mb-2">Categories</h4>{" "}
        {categories.map((item) => (
          <div key={item} className="flex items-center mb-2">
            {" "}
            <input
              type="checkbox"
              checked={filters.categories.includes(item)}
              onChange={() => handleChange("categories", item)}
              className="mr-2"
            />
            <label className="text-gray-700 text-sm">{item}</label>{" "}
          </div>
        ))}{" "}
      </div>
      {/* 3. Plan Dropdown (all-in-one logic) */}{" "}
      <div>
        <h4 className="font-semibold text-lg mb-2">Plan</h4>{" "}
        <div className="relative w-full">
          {" "}
          <button
            className="w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
            onClick={handlePlanToggle}
          >
            <span>Select options</span>{" "}
            {isPlanOpen ? (
              <FaChevronUp className="w-4 h-4" />
            ) : (
              <FaChevronDown className="w-4 h-4" />
            )}{" "}
          </button>{" "}
          {isPlanOpen && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-md shadow-lg">
              {" "}
              <div className="relative p-2">
                {" "}
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
                  <CiSearch size={20} />{" "}
                </div>{" "}
                <input
                  type="text"
                  placeholder="Search" // Attach the ref here
                  ref={planSearchRef}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                  value={planSearchQuery}
                  onChange={(e) => setPlanSearchQuery(e.target.value)}
                />{" "}
              </div>{" "}
              <div className="p-2 max-h-48 overflow-y-auto">
                {" "}
                {filteredPlanOptions.length > 0 ? (
                  filteredPlanOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-center px-2 py-1 cursor-pointer hover:bg-gray-100 rounded-md"
                    >
                      {" "}
                      <input
                        type="checkbox"
                        className="mr-2" // FIX 1: Change to check if the option is in the filters.plan array
                        checked={filters.plan.includes(option)}
                        onChange={() =>
                          // FIX 2: Correct the onChange handler to use the array logic
                          handleChange("plan", option)
                        }
                      />{" "}
                      <span className="text-gray-700">{option}</span>{" "}
                    </label>
                  ))
                ) : (
                  <div className="text-center text-gray-500">
                    No options found.{" "}
                  </div>
                )}{" "}
              </div>{" "}
            </div>
          )}{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};

export default Filter;
