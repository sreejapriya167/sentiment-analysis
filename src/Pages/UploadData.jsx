import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function UploadData() {
  const [file, setFile] = useState(null);
  const [legislationTopic, setLegislationTopic] = useState("");
  const [stakeholderType, setStakeholderType] = useState("");

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Handle submit button click
  const handleSubmit = () => {
    if (!file) {
      alert("Please select a file before submitting.");
      return;
    }
    alert(`File "${file.name}" submitted successfully!`);
    // Add API upload logic here if needed
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-1 ml-56 p-6 bg-gray-50 min-h-screen">
        <div className="bg-white shadow rounded-xl p-8 max-w-3xl mx-auto">
          <h1 className="text-xl font-semibold text-gray-800 mb-2">
            Upload Stakeholder Comments
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Upload or paste comments from stakeholders for sentiment analysis
          </p>

          {/* Legislation Topic + Stakeholder Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Legislation Topic <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Environmental Protection Act 2024"
                value={legislationTopic}
                onChange={(e) => setLegislationTopic(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stakeholder Type <span className="text-red-500">*</span>
              </label>
              <select
                value={stakeholderType}
                onChange={(e) => setStakeholderType(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select stakeholder type</option>
                <option value="business">Business</option>
                <option value="ngo">NGO</option>
                <option value="government">Government</option>
                <option value="individual">Individual</option>
              </select>
            </div>
          </div>

          {/* File Upload Box */}
          <div className="mb-6">
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-10 text-center bg-gray-50 cursor-pointer hover:border-blue-500 transition"
            >
              <span className="text-4xl mb-2">📤</span>
              <p className="text-base font-medium text-gray-700">
                Drop files here or click to browse
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Supports PDF, DOCX, and TXT files
              </p>
              <input
                id="file-upload"
                type="file"
                accept=".pdf,.docx,.txt"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {/* Display selected file */}
            {file && (
              <p className="mt-2 text-sm text-gray-600 text-center">
                Selected file: <strong>{file.name}</strong>
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Analyze Comments
          </button>
        </div>
      </main>
    </div>
  );
}
