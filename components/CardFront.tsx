import React from 'react';
import { EmployeeData } from '../types';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

interface CardFrontProps {
  data: EmployeeData;
}

export const CardFront: React.FC<CardFrontProps> = ({ data }) => {
  return (
    <div 
      className="relative w-[3.375in] h-[2.125in] bg-zinc-950 overflow-hidden shadow-2xl flex-shrink-0 print-exact text-white"
      style={{ aspectRatio: '3.375 / 2.125' }}
    >
      {/* Decorative Slanted Lines / Background Design */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -right-20 w-40 h-[150%] bg-zinc-900 transform -skew-x-12 border-l border-zinc-800"></div>
        <div className="absolute -top-10 -right-10 w-20 h-[150%] bg-zinc-800/50 transform -skew-x-12"></div>
        
        {/* Golden accent line */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full h-full flex flex-col p-4">
        {/* Header Logo Area */}
        <div className="flex justify-between items-start mb-1">
          <div className="flex flex-col">
            <div className="flex items-center space-x-1">
               {data.logoImage ? (
                 <div className="w-5 h-5 mr-2 rounded-sm bg-white/10 flex items-center justify-center overflow-hidden">
                   <img src={data.logoImage} alt="Logo" className="w-full h-full object-contain" />
                 </div>
               ) : (
                 <div className="flex space-x-[2px] mr-2">
                    <div className="w-1 h-4 bg-white transform -skew-x-[20deg]"></div>
                    <div className="w-1 h-4 bg-gold-500 transform -skew-x-[20deg]"></div>
                    <div className="w-1 h-4 bg-white transform -skew-x-[20deg]"></div>
                 </div>
               )}
               <h1 className="font-serif text-sm tracking-widest font-bold text-white uppercase leading-none">
                Legal Success <span className="text-gold-500">India</span>
              </h1>
            </div>
            <p className="text-[0.4rem] text-zinc-400 tracking-wider ml-6 uppercase mt-0.5">Excellence in Legal Practice</p>
          </div>
          
          {/* ID Pill */}
          <div className="bg-zinc-800 border border-zinc-700 px-2 py-0.5 rounded text-[0.5rem] font-mono tracking-wide text-gold-400">
            {data.employeeId || 'ID-0000'}
          </div>
        </div>

        <div className="flex-1 flex items-center mt-2">
          {/* Photo Section */}
          <div className="relative mr-4">
            <div className="w-20 h-20 rounded-full border-[3px] border-zinc-800 shadow-xl overflow-hidden relative z-10 bg-zinc-800">
              {data.profileImage ? (
                <img 
                  src={data.profileImage} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-600 bg-zinc-900">
                  <span className="text-xs">No Photo</span>
                </div>
              )}
            </div>
            {/* Decorative ring behind photo */}
            <div className="absolute -inset-1 rounded-full border border-gold-500/50 -z-0"></div>
          </div>

          {/* Details Section */}
          <div className="flex-1 space-y-1">
             <div>
                <h2 className="font-serif text-xl leading-tight font-bold text-white capitalize">
                  {data.fullName || 'Employee Name'}
                </h2>
                <p className="text-[0.6rem] font-medium text-gold-400 uppercase tracking-widest">
                  {data.designation || 'Designation'}
                </p>
             </div>

             <div className="h-[1px] w-12 bg-zinc-700 my-1.5"></div>

             <div className="space-y-1">
                <div className="flex items-center text-[0.5rem] text-zinc-300">
                  <Phone className="w-2.5 h-2.5 mr-1.5 text-gold-500" />
                  <span>{data.phone}</span>
                </div>
                <div className="flex items-center text-[0.5rem] text-zinc-300">
                  <Mail className="w-2.5 h-2.5 mr-1.5 text-gold-500" />
                  <span className="truncate max-w-[120px]">{data.email}</span>
                </div>
                <div className="flex items-center text-[0.5rem] text-zinc-300">
                  <MapPin className="w-2.5 h-2.5 mr-1.5 text-gold-500" />
                  <span className="truncate max-w-[120px]">Kolkata, India</span>
                </div>
             </div>
          </div>
        </div>

        {/* Footer Stripe */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gold-500"></div>
      </div>
    </div>
  );
};
