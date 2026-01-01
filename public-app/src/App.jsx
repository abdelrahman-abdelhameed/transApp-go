import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Book from './pages/Book';
import Track from './pages/Track';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500/30 selection:text-cyan-50 overflow-x-hidden">
        {/* Background Gradients */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        </div>

        <Navbar />

        <main className="relative z-10 container mx-auto px-4 py-12 min-h-[calc(100vh-160px)] flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<Book />} />
            <Route path="/track" element={<Track />} />
          </Routes>
        </main>

        <footer className="relative z-10 border-t border-slate-800/50 bg-slate-950/50 backdrop-blur-sm py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} TransCorp. Premium Global Logistics.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
