import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

const destinations = [
   {
      id: 1,
      name: 'Bali, Indonesia',
      price: '$850',
      rating: 4.8,
      image: 'https://m.media-amazon.com/images/I/41Ewz9+JIrL._AC_UF894,1000_QL80_.jpg',
      desc: 'Tropical paradise with pristine beaches and vibrant culture.'
   },
   {
      id: 2,
      name: 'Kyoto, Japan',
      price: '$1,200',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop',
      desc: 'Ancient temples, traditional tea houses, and cherry blossoms.'
   },
   {
      id: 3,
      name: 'Santorini, Greece',
      price: '$1,400',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1613395877344-13d4c2ce5d4d?q=80&w=1000&auto=format&fit=crop',
      desc: 'Stunning sunsets and white-washed architecture by the sea.'
   },
];

const DestinationCard = ({ dest, index }) => {
   return (
      <motion.div
         initial={{ opacity: 0, y: 50 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.5, delay: index * 0.1 }}
         className="group relative overflow-hidden rounded-3xl h-[450px] cursor-pointer"
      >
         <img
            src={dest.image}
            alt={dest.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
         />

         {/* Gradient Overlay which becomes stronger on hover */}
         <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

         {/* Content */}
         <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full">
            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
               <div className="flex justify-between items-end mb-2">
                  <h3 className="text-2xl font-bold font-heading text-white">{dest.name}</h3>
                  <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-2 py-1 rounded-lg">
                     <Star size={16} className="text-yellow-400 fill-yellow-400" />
                     <span className="text-sm font-semibold text-white">{dest.rating}</span>
                  </div>
               </div>

               <p className="text-slate-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75 line-clamp-2">
                  {dest.desc}
               </p>

               <div className="flex items-center justify-between mt-4">
                  <div>
                     <span className="text-xs text-slate-400 uppercase tracking-widest">Starting from</span>
                     <p className="text-xl font-bold text-cyan-400">{dest.price}</p>
                  </div>

                  <button className="h-12 w-12 rounded-full bg-white text-black flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                     <ArrowRight size={20} />
                  </button>
               </div>
            </div>
         </div>
      </motion.div>
   );
};

const Destinations = () => {
   return (
      <section className="section-padding relative">
         <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
               <div className="max-w-xl">
                  <span className="text-blue-400 font-medium tracking-wide uppercase text-sm mb-2 block">Top Destinations</span>
                  <h2 className="text-4xl md:text-5xl font-bold font-heading">
                     Explore <span className="text-gradient">Unknown Lands</span>
                  </h2>
               </div>
               <button className="text-white border-b border-blue-500 hover:text-blue-400 transition-colors pb-1 flex items-center gap-2">
                  View all destinations <ArrowRight size={16} />
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {destinations.map((dest, index) => (
                  <DestinationCard key={dest.id} dest={dest} index={index} />
               ))}
            </div>
         </div>
      </section>
   );
};

export default Destinations;
