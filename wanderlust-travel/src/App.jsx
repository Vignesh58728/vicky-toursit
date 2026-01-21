import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-cyan-500/30">
      <Navbar />
      <Hero />
      <Destinations />

      {/* Spacer or additional section placeholder */}
      <section className="py-20 text-center">
        <div className="container">
          <div className="p-12 rounded-3xl bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading">Ready for your next adventure?</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">Join thousands of travelers who have found their perfect getaway with WanderLust.</p>
            <button className="btn-primary">Start Planning Now</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
