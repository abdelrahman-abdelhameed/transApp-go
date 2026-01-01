import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Truck, LogOut } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Bookings from './pages/Bookings';

function SidebarItem({ to, icon: Icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      className={`group flex items-center space-x-3 px-6 py-4 transition-all duration-300 border-l-4 ${isActive ? 'bg-cyan-500/10 text-cyan-400 border-cyan-400' : 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'}`}
    >
      <Icon className={`h-5 w-5 ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'} transition-colors duration-300`} />
      <span className="font-medium">{label}</span>
      {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />}
    </Link>
  );
}

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-slate-900/50 backdrop-blur-xl border-r border-white/5 flex flex-col relative z-20">
          <div className="p-8 flex items-center space-x-3">
            <div className="relative">
              <Truck className="h-8 w-8 text-cyan-500" />
              <div className="absolute inset-0 bg-cyan-500/20 blur-lg rounded-full" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">TransAdmin</span>
          </div>

          <nav className="flex-1 mt-6 space-y-1">
            <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
            <SidebarItem to="/bookings" icon={Package} label="Bookings" />
          </nav>

          <div className="p-6">
            <button className="flex items-center space-x-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 px-6 py-4 rounded-xl w-full transition-all duration-300 group border border-transparent hover:border-red-500/10">
              <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto relative bg-slate-950">
          {/* Background Decoration */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-64 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px]" />
          </div>

          <header className="relative z-10 bg-slate-900/30 backdrop-blur-md border-b border-white/5 px-8 py-6 sticky top-0">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white tracking-wide">Admin Portal</h2>
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-[2px]">
                  <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center">
                    <span className="text-sm font-bold text-cyan-400">A</span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="relative z-10 p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/bookings" element={<Bookings />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
