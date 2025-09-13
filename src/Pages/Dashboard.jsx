import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import { MessageSquare, TrendingUp, Target, Brain, Download } from 'lucide-react';
import Navbar from "../components/Navbar"; // Import Navbar

const Dashboard = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  // Sample data as before...
  const sentimentData = [
    { name: 'Positive', value: 45, count: 540, color: '#3b82f6' },
    { name: 'Negative', value: 25, count: 300, color: '#ef4444' },
    { name: 'Neutral', value: 30, count: 360, color: '#6b7280' }
  ];
  const trendData = [
    { month: 'Jan', sentiment: 72, volume: 45 },
    { month: 'Feb', sentiment: 75, volume: 52 },
    { month: 'Mar', sentiment: 73, volume: 48 },
    { month: 'Apr', sentiment: 78, volume: 61 },
    { month: 'May', sentiment: 82, volume: 73 },
    { month: 'Jun', sentiment: 80, volume: 68 }
  ];
  const recentComments = [
    { id: 1, text: "Absolutely incredible experience!", sentiment: "Positive", emotion: "Ecstatic", date: "2024-03-18", intensity: 95 },
    { id: 2, text: "Not what I expected, quite disappointed", sentiment: "Negative", emotion: "Frustrated", date: "2024-03-18", intensity: 78 },
    { id: 3, text: "Pretty standard, nothing special here", sentiment: "Neutral", emotion: "Indifferent", date: "2024-03-17", intensity: 45 },
    { id: 4, text: "Mind-blowing support team!", sentiment: "Positive", emotion: "Amazed", date: "2024-03-17", intensity: 92 }
  ];

  return (
    <div className={`flex h-screen font-sans ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Sidebar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Neural Dashboard</h1>
            <p className="text-slate-600">Real-time sentiment intelligence</p>
          </div>
          <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Data
          </button>
        </div>

        {/* Example Statistic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <p className="text-sm font-medium text-slate-600">Total Comments</p>
            <p className="text-3xl font-bold">1,247</p>
            <p className="text-xs text-slate-500">Neural networks analyzed</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <p className="text-sm font-medium text-slate-600">Positive Rate</p>
            <p className="text-3xl font-bold">68%</p>
            <p className="text-xs text-slate-500">Sentiment classification</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <p className="text-sm font-medium text-slate-600">Engagement Score</p>
            <p className="text-3xl font-bold">8.2/10</p>
            <p className="text-xs text-slate-500">AI-powered insights</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <p className="text-sm font-medium text-slate-600">AI Accuracy</p>
            <p className="text-3xl font-bold">94%</p>
            <p className="text-xs text-slate-500">Machine learning precision</p>
          </div>
        </div>

        {/* Charts and Comments Section (you can paste your existing code here) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-xl font-semibold">Sentiment Distribution</h3>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={100}
                    dataKey="value"
                    stroke="#ffffff"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid #e5e7eb', borderRadius: '8px', color: '#1f2937' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {sentimentData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm font-medium">{item.name} {item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-xl font-semibold">Sentiment Trends</h3>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="sentiment" stroke="#3b82f6" fill="#bfdbfe" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Comments</h3>
          <div className="space-y-4 max-h-64 overflow-y-auto">
            {recentComments.map((comment) => (
              <div key={comment.id} className="border border-slate-200 rounded-md p-4 hover:shadow-md transition">
                <p className="text-slate-800">{comment.text}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
                  <span>Sentiment: {comment.sentiment}</span>
                  <span>Emotion: {comment.emotion}</span>
                  <span>Date: {comment.date}</span>
                  <span>Intensity: {comment.intensity}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
