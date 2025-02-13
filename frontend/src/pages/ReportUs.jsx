import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { GoChevronLeft } from "react-icons/go";
import { useNavigate } from "react-router-dom";

const ReportUs = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    userId: "",
    issue: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/report-issue", formData);
      toast.success("Issue reported successfully");
      navigate("/signin");
    } catch (error) {
      toast.error(error.response?.data?.error || "Error submitting report");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        {/* Header */}
        <div className="flex items-center mb-6">
          <GoChevronLeft
            className="text-gray-600 cursor-pointer text-xl"
            onClick={() => navigate("/signin")}
          />
          <h2 className="text-2xl font-semibold text-gray-800 ml-2">
            Report Issue
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-medium mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label
              htmlFor="userId"
              className="block text-gray-700 text-sm font-medium mb-1"
            >
              User ID (if applicable)
            </label>
            <input
              type="text"
              id="userId"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="issue"
              className="block text-gray-700 text-sm font-medium mb-1"
            >
              Describe Your Issue
            </label>
            <textarea
              id="issue"
              name="issue"
              value={formData.issue}
              onChange={handleChange}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            ></textarea>
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="w-1/2 px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition duration-200"
            >
              Back to Login
            </button>
            <button
              type="submit"
              className="w-1/2 px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition duration-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportUs;
