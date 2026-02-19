import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { EmployeeData } from '../types';
import { Globe, MapPin, Phone } from 'lucide-react';

interface CardBackProps {
  data: EmployeeData;
}

export const CardBack: React.FC<CardBackProps> = ({ data }) => {
  const qrValue = `https://legalsuccessindia.com/employee/${data.employeeId}`;

  return (
    <div 
      className="relative w-[3.375in] h-[2.125in] bg-white overflow-hidden shadow-2xl flex-shrink-0 print-exact flex flex-col"
      style={{ aspectRatio: '3.375 / 2.125' }}
    >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ 
               backgroundImage: 'radial-gradient(circle at 1px 1px, black 1px, transparent 0)', 
               backgroundSize: '10px 10px' 
             }}>
        </div>

        <div className="flex-1 p-5 flex flex-col justify-between relative z-10">
            {/* Top Info */}
            <div className="text-center space-y-2">
               {data.logoImage ? (
                 <img src={data.logoImage} alt="Logo" className="mx-auto h-6 w-6 object-contain" />
               ) : null}
               <h3 className="font-serif text-lg font-bold text-gray-900 tracking-wide border-b pb-2 border-gray-200 inline-block px-4">
                 LEGAL SUCCESS INDIA
               </h3>
               <div className="text-[0.55rem] text-gray-600 space-y-0.5">
                  <p className="flex items-center justify-center gap-1">
                    <MapPin className="w-2 h-2 text-gold-600" />
                    8/5 Mominpore Road, Kolkata 700023
                  </p>
                  <p className="flex items-center justify-center gap-1">
                    <Globe className="w-2 h-2 text-gold-600" />
                    legalsuccessindia.com
                  </p>
                  <p className="flex items-center justify-center gap-1">
                    <Phone className="w-2 h-2 text-gold-600" />
                    9007299384 / 6290634766
                  </p>
               </div>
            </div>

            {/* Bottom Section */}
            <div className="flex justify-between items-end mt-2">
                <div className="text-[0.45rem] text-gray-400 max-w-[60%] leading-relaxed">
                   <p className="font-bold text-gray-900 mb-0.5">Terms & Conditions</p>
                   <p>This card is property of Legal Success India. If found, please return to the address mentioned above. Unauthorized use is strictly prohibited.</p>
                </div>

                <div className="flex flex-col items-center">
                    <div className="bg-white p-1 border border-gray-100 shadow-sm">
                        <QRCodeSVG 
                            value={qrValue} 
                            size={55} 
                            level="M"
                            fgColor="#000000"
                            bgColor="#ffffff"
                        />
                    </div>
                    <span className="text-[0.4rem] text-gray-400 mt-1 font-mono">{data.employeeId}</span>
                </div>
            </div>
        </div>

        <div className="h-1 w-full bg-zinc-900"></div>
    </div>
  );
};
