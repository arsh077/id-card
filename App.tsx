import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { Download, Printer, RotateCcw, Upload, BadgeCheck } from 'lucide-react';
import { INITIAL_DATA, EmployeeData } from './types';
import { CardFront } from './components/CardFront';
import { CardBack } from './components/CardBack';
import { InputGroup } from './components/InputGroup';

export default function App() {
  const [data, setData] = useState<EmployeeData>(INITIAL_DATA);
  const [loading, setLoading] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({ ...prev, profileImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({ ...prev, logoImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = async () => {
    if (!printRef.current) return;
    setLoading(true);
    
    try {
      // Capture Front
      const frontElement = document.getElementById('card-front');
      if (frontElement) {
        const canvasFront = await html2canvas(frontElement, { scale: 3, useCORS: true, backgroundColor: null });
        const linkFront = document.createElement('a');
        linkFront.download = `${data.employeeId}-Front.png`;
        linkFront.href = canvasFront.toDataURL('image/png');
        linkFront.click();
      }

      // Capture Back
      const backElement = document.getElementById('card-back');
      if (backElement) {
        const canvasBack = await html2canvas(backElement, { scale: 3, useCORS: true, backgroundColor: null });
        const linkBack = document.createElement('a');
        linkBack.download = `${data.employeeId}-Back.png`;
        linkBack.href = canvasBack.toDataURL('image/png');
        linkBack.click();
      }
    } catch (err) {
      console.error("Download failed", err);
      alert("Failed to download image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    if(window.confirm("Are you sure you want to reset all fields?")) {
        setData(INITIAL_DATA);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
      <header className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-black rounded-lg">
             <div className="flex space-x-[2px]">
                <div className="w-1.5 h-6 bg-white transform -skew-x-[20deg]"></div>
                <div className="w-1.5 h-6 bg-gold-500 transform -skew-x-[20deg]"></div>
                <div className="w-1.5 h-6 bg-white transform -skew-x-[20deg]"></div>
             </div>
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold text-gray-900">ID Card Generator</h1>
            <p className="text-sm text-gray-500">Legal Success India • Official Tool</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button 
            onClick={handleDownload}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : (
                <>
                    <Download className="w-4 h-4" />
                    Download PNG
                </>
            )}
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-gold-500 rounded-md hover:bg-gold-400 transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4" />
            Print ID
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Editor Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-gold-600" />
              Employee Details
            </h2>
            
            <div className="space-y-4">
               {/* Photo Upload */}
               <div className="flex items-center gap-4 p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50/50">
                  <div className="relative w-16 h-16 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
                    {data.profileImage ? (
                      <img src={data.profileImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                         <Upload className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Profile Photo</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="block w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold-500 file:text-black hover:file:bg-gold-400 cursor-pointer"
                    />
                  </div>
               </div>
               <div className="flex items-center gap-4 p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50/50">
                  <div className="relative w-16 h-16 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0 border-2 border-white shadow-sm p-2">
                    {data.logoImage ? (
                      <img src={data.logoImage} alt="Logo Preview" className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                         <Upload className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company Logo</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="block w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold-500 file:text-black hover:file:bg-gold-400 cursor-pointer"
                    />
                  </div>
               </div>

               <div className="grid grid-cols-1 gap-4">
                  <InputGroup 
                    label="Full Name" 
                    name="fullName" 
                    value={data.fullName} 
                    onChange={handleInputChange}
                    placeholder="e.g. Aditya Roy"
                  />
                  <InputGroup 
                    label="Designation" 
                    name="designation" 
                    value={data.designation} 
                    onChange={handleInputChange}
                    placeholder="e.g. Legal Advisor"
                  />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <InputGroup 
                    label="Employee ID" 
                    name="employeeId" 
                    value={data.employeeId} 
                    onChange={handleInputChange}
                  />
                  <InputGroup 
                    label="Blood Group" 
                    name="bloodGroup" 
                    value={data.bloodGroup} 
                    onChange={handleInputChange}
                  />
               </div>

               <InputGroup 
                  label="Phone Number" 
                  name="phone" 
                  value={data.phone} 
                  onChange={handleInputChange}
                />
                
               <InputGroup 
                  label="Email Address" 
                  name="email" 
                  value={data.email} 
                  onChange={handleInputChange}
                />
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
             <p className="font-semibold mb-1">Printing Tips:</p>
             <ul className="list-disc list-inside space-y-1 opacity-90">
                <li>Use CR80 (Standard ID) card size setting.</li>
                <li>Ensure background graphics are enabled in print dialog.</li>
                <li>Recommended card stock: PVC or 300gsm laminated paper.</li>
             </ul>
          </div>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7">
           <div className="sticky top-8">
              <div className="flex items-center justify-between mb-4">
                 <h2 className="text-lg font-semibold">Live Preview</h2>
                 <span className="text-xs font-mono bg-gray-200 px-2 py-1 rounded text-gray-600">3.375" × 2.125"</span>
              </div>

              <div className="bg-gray-200/50 rounded-xl p-8 border border-gray-200 flex flex-col items-center gap-8 overflow-auto min-h-[600px] justify-center">
                 
                 {/* Print Area Wrapper */}
                 <div id="print-area" ref={printRef} className="flex flex-col gap-8 items-center print:items-start print:gap-0">
                    
                    {/* Front */}
                    <div className="flex flex-col gap-2 print:mb-[5mm]">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider text-center print:hidden">Front Side</span>
                        <div id="card-front" className="shadow-2xl print:shadow-none">
                           <CardFront data={data} />
                        </div>
                    </div>

                    {/* Back */}
                    <div className="flex flex-col gap-2 print:break-before-page">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider text-center print:hidden">Back Side</span>
                        <div id="card-back" className="shadow-2xl print:shadow-none">
                           <CardBack data={data} />
                        </div>
                    </div>

                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
