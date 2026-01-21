import React from 'react';
import { Compass, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
   return (
      <footer className="relative bg-[#020617] pt-20 pb-10 overflow-hidden border-t border-white/5">
         <div className="container relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
               <div className="md:col-span-2">
                  <div className="flex items-center gap-2 mb-6">
                     <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full">
                        <Compass size={24} className="text-white" />
                     </div>
                     <span className="text-xl font-bold font-heading text-white">
                        Wander<span className="text-cyan-400">Lust</span>
                     </span>
                  </div>
                  <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                     Discovering the world's most beautiful places, one journey at a time. Join us and create memories that last a lifetime.
                  </p>
                  <div className="flex gap-4">
                     {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                        <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                           <Icon size={18} />
                        </a>
                     ))}
                  </div>
               </div>

               <div>
                  <h4 className="text-white font-bold mb-6">Quick Links</h4>
                  <ul className="space-y-4">
                     {['About Us', 'Destinations', 'Tour Packages', 'Gallery', 'Contact'].map((item) => (
                        <li key={item}>
                           <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{item}</a>
                        </li>
                     ))}
                  </ul>
               </div>

               <div>
                  <h4 className="text-white font-bold mb-6">Support</h4>
                  <ul className="space-y-4">
                     {['Help Center', 'Terms of Service', 'Legal', 'Privacy Policy', 'Status'].map((item) => (
                        <li key={item}>
                           <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{item}</a>
                        </li>
                     ))}
                  </ul>
               </div>
            </div>

            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
               <p className="text-slate-500 text-sm">© 2024 WanderLust. All rights reserved.</p>
               <div className="flex gap-8">
                  <a href="#" className="text-slate-500 text-sm hover:text-white">Privacy</a>
                  <a href="#" className="text-slate-500 text-sm hover:text-white">Terms</a>
                  <a href="#" className="text-slate-500 text-sm hover:text-white">Sitemap</a>
               </div>
            </div>
         </div>
      </footer>
   );
};

export default Footer;
