"use client"

import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { LayoutDashboard, AlertCircle, CheckCircle2, Clock, BarChart3, TrendingUp, Filter } from 'lucide-react';
import Navbar from '../../components/Navbar';

import { useRouter } from 'next/navigation';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
);

const Dashboard = () => {
  const router = useRouter();
  const [metrics, setMetrics] = useState({
    total: 1248,
    resolved: 980,
    pending: 162,
    critical: 106
  });

  useEffect(() => {
    const userStr = localStorage.getItem("awaaz_user");
    if (!userStr) {
      router.push("/login?mode=admin");
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== "admin") {
      router.push("/login?mode=admin");
    }
  }, [router]);

  const categoryData = {
    labels: ['Electricity', 'Water', 'Roads', 'Health', 'Education', 'Waste'],
    datasets: [
      {
        label: 'Grievances',
        data: [350, 280, 450, 150, 120, 210],
        backgroundColor: '#8B5CF6',
        borderRadius: 12,
        borderSkipped: false,
      },
    ],
  };

  const statusData = {
    labels: ['Resolved', 'Pending', 'Rejected'],
    datasets: [
      {
        data: [920, 450, 190],
        backgroundColor: [
          '#10B981',
          '#F59E0B',
          '#EF4444',
        ],
        borderWidth: 0,
      },
    ],
  };

  const trendData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Grievances Received',
        data: [45, 59, 80, 81, 56, 95, 110],
        fill: true,
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        borderColor: '#8B5CF6',
        pointBackgroundColor: '#8B5CF6',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1F2937',
        titleColor: '#F9FAFB',
        bodyColor: '#F9FAFB',
        padding: 12,
        cornerRadius: 12,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#9CA3AF' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#9CA3AF' }
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
              Analytics <span className="text-primary">Hub</span>
            </h1>
            <p className="text-gray-500 font-medium">Monitoring citizen voices in real-time with AwaazAI</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <TrendingUp className="w-4 h-4" />
              Generate Report
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Inflow', value: metrics.total, icon: BarChart3, color: 'text-blue-400', bg: 'bg-blue-400/10' },
            { label: 'Redressed', value: metrics.resolved, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
            { label: 'Processing', value: metrics.pending, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
            { label: 'Critical Esc.', value: metrics.critical, icon: AlertCircle, color: 'text-rose-400', bg: 'bg-rose-400/10' },
          ].map((m, idx) => (
            <div key={idx} className="glass p-8 rounded-[2rem] border border-white/5 transition-transform hover:scale-[1.02] cursor-default">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl ${m.bg} ${m.color}`}>
                  <m.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">+12.4%</span>
              </div>
              <p className="text-3xl font-black mb-1">{m.value.toLocaleString()}</p>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-tight">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass p-8 rounded-[2.5rem] border border-white/5">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Weekly Volumetric Analysis
            </h3>
            <div className="h-[300px]">
              <Line data={trendData} options={chartOptions} />
            </div>
          </div>
          
          <div className="glass p-8 rounded-[2.5rem] border border-white/5">
            <h3 className="text-xl font-bold mb-8">Status Breakdown</h3>
            <div className="h-[300px] flex items-center justify-center relative">
              <Pie 
                data={statusData} 
                options={{
                  responsive: true,
                  plugins: { legend: { position: 'bottom', labels: { color: '#9CA3AF', font: { weight: 'bold' } } } }
                }} 
              />
            </div>
          </div>

          <div className="lg:col-span-3 glass p-8 rounded-[2.5rem] border border-white/5">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Category Distribution</h3>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-xs font-bold text-gray-500">Live Metric</span>
              </div>
            </div>
            <div className="h-[400px]">
              <Bar data={categoryData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
