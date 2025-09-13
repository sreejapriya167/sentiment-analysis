import React from "react";
import Navbar from "../components/Navbar"; // adjust the path if needed

export default function Home() {
  return (
    <div className="flex h-screen font-sans">
      {/* Sidebar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-2">Welcome to SentimentLens</h1>
        <p className="text-slate-600">
          Analyze sentiment, generate summaries, and create word clouds from your text content
        </p>

        {/* Upload Section */}
        <div className="flex gap-6 mt-6 flex-col md:flex-row">
          {/* Drop Box */}
          <div className="flex-1 border-2 border-dashed border-slate-300 rounded-lg p-10 text-center bg-slate-100">
            <p className="text-lg">📤 Drop files here or click to browse</p>
            <span className="text-sm text-slate-500">Supports PDF, DOCX, and TXT files</span>
          </div>

          {/* Text Area */}
          <div className="flex-1 flex flex-col">
            <label className="font-semibold mb-2">Or paste your text here:</label>
            <textarea
              placeholder="hi"
              className="flex-1 border border-slate-300 rounded-lg p-3 resize-none"
            ></textarea>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
          <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Refresh Analysis
          </button>
        </div>
      </main>
    </div>
  );
}
