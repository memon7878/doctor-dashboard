import React from "react";
import { motion } from "framer-motion";

const Setting = () => {
  return (
    <div className="p-6 w-full">
      {/* Page Title */}
      <motion.h1
        className="text-3xl font-semibold mb-6 text-gray-800"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Settings
      </motion.h1>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Profile Settings */}
        <motion.div
          className="bg-white rounded-xl shadow-md p-5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Profile Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600">Full Name</label>
              <input
                type="text"
                className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-200"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600">Email Address</label>
              <input
                type="email"
                className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-200"
                placeholder="doctor@example.com"
              />
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
              Save Profile
            </button>
          </div>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          className="bg-white rounded-xl shadow-md p-5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Security</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600">Current Password</label>
              <input
                type="password"
                className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600">New Password</label>
              <input
                type="password"
                className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-200"
              />
            </div>

            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
              Update Password
            </button>
          </div>
        </motion.div>
      </div>

      {/* Notifications */}
      <motion.div
        className="bg-white rounded-xl shadow-md p-5 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Notifications</h2>

        <div className="flex items-center justify-between py-2">
          <span className="text-gray-700">Email Notifications</span>
          <input type="checkbox" className="transform scale-125" />
        </div>

        <div className="flex items-center justify-between py-2">
          <span className="text-gray-700">Appointment Alerts</span>
          <input type="checkbox" className="transform scale-125" />
        </div>

        <div className="flex items-center justify-between py-2">
          <span className="text-gray-700">New Patient Message</span>
          <input type="checkbox" className="transform scale-125" />
        </div>
      </motion.div>

    </div>
  );
};

export default Setting;
