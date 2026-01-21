import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
   return (
      <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
         {/* Background with Overlay */}
         <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
               backgroundImage: 'url("https://m.media-amazon.com/images/I/41Ewz9+JIrL._AC_UF894,1000_QL80_.jpg")'
            }}
         >
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#020617]" />
         </div>

         {/* Content */}
         <div className="relative z-10 container text-center px-4 mt-20">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.2 }}
            >
               <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-6 backdrop-blur-md">
                  Explore the world with us
               </span>
               <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading mb-6 tracking-tight leading-tight">
                  Discove= the <br />
                  <span className="text-gradient">Unseen World</span>
               </h1>
               <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                  Experience the thrill of travel with curated journeys to the most breathtaking destinations on Earth.
               </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               className="glass-panel p-3 rounded-2xl md:rounded-full max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2 shadow-2xl border border-white/10"
            >
               <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 bg-white/5 rounded-full border border-white/5 focus-within:bg-white/10 transition-colors">
                  <MapPin className="text-blue-400" size={20} />
                  <div className="flex flex-col items-start">
                     <span className="text-xs text-slate-400">Location</span>
                     <input
                        type="text"
                        placeholder="Where to go?"
                        className="bg-transparent border-none outline-none text-white text-sm w-full placeholder-slate-500"
                     />
                  </div>
               </div>

               <div className="w-px h-10 bg-white/10 hidden md:block" />

               <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 bg-white/5 rounded-full border border-white/5 focus-within:bg-white/10 transition-colors">
                  <Calendar className="text-blue-400" size={20} />
                  <div className="flex flex-col items-start">
                     <span className="text-xs text-slate-400">Date</span>
                     <input
                        type="text"
                        placeholder="Select dates"
                        className="bg-transparent border-none outline-none text-white text-sm w-full placeholder-slate-500"
                     />
                  </div>
               </div>

               <div className="w-px h-10 bg-white/10 hidden md:block" />

               <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 bg-white/5 rounded-full border border-white/5 focus-within:bg-white/10 transition-colors">
                  <Users className="text-blue-400" size={20} />
                  <div className="flex flex-col items-start">
                     <span className="text-xs text-slate-400">Guests</span>
                     <input
                        type="text"
                        placeholder="Add guests"
                        className="bg-transparent border-none outline-none text-white text-sm w-full placeholder-slate-500"
                     />
                  </div>
               </div>

               <button className="w-full md:w-auto p-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-lg shadow-blue-600/30">
                  <Search size={24} />
               </button>
            </motion.div>
         </div>

         {/* Decorative gradient at bottom */}
         <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020617] to-transparent pointer-events-none" />
      </div>
   );
};

export default Hero;
