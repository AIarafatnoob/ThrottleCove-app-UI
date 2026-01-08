import React from 'react';
import { Link } from 'react-router-dom';

const RegistrationView: React.FC = () => {
    return (
        <div className="w-full pb-24 flex flex-col">
            {/* Header - standardized */}
            <div className="flex items-center justify-between px-6 pt-2 pb-6 flex-shrink-0">
                <Link to="/" className="text-gray-500 hover:text-white transition-colors">
                    <span className="material-icons-round text-3xl">expand_more</span>
                </Link>
                <div className="flex items-center gap-2 text-sm font-bold tracking-wider text-gray-400 uppercase">
                    <span className="material-icons-round text-base">chrome_reader_mode</span>
                    <span>My Registration</span>
                </div>
                <button className="text-gray-500 hover:text-white transition-colors">
                    <span className="material-icons-round text-2xl">more_vert</span>
                </button>
            </div>

            <div className="px-5 mt-2 space-y-6">
                {/* Registration Card */}
                <div className="relative w-full aspect-[1.586/1] rounded-2xl overflow-hidden shadow-2xl group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0f2e2e] via-[#0f1f1f] to-black p-6 flex flex-col justify-between border border-white/5">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4 items-center">
                                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                                    <img alt="State Emblem" className="h-6 w-auto opacity-80 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTa82EPMAqJzSNC895W1qgdSgxrCIg0mlj4U5-mjQTKP2ZWyBxRTodM9KgFYvvTXtAYN7JBVD4LS-xpM4o7pJj3vxtSIDlRCVelh3OSvSjsMETPrA_5e52PRBz8mNI-stmgi7lVncuMs_cKn6hyCrLWPur0XLLYWAwzV1h22QyD020RatO7jvkicD9E-UismF7kMEQ5s3WgFh8LQcS-vJub6wUTyJSiM44MHAAd-gHxtnN00rA0JjstTcFbvAuA5n3mhfY4asGhg" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Vehicle Registration</p>
                                    <p className="text-sm font-bold text-white tracking-wide">REPUBLIC OF MOTORING</p>
                                </div>
                            </div>
                            <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                <span className="material-icons-round text-white/50 text-xl">refresh</span>
                            </button>
                        </div>
                        <div className="flex gap-5 items-end">
                            <div className="w-24 h-28 bg-white/5 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center shadow-lg relative">
                                <span className="material-icons-round text-6xl text-white/20">two_wheeler</span>
                            </div>
                            <div className="mb-2">
                                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Reg Number</p>
                                <p className="text-xl font-mono text-white tracking-[0.15em] font-medium shadow-black drop-shadow-md">KW-9283-PL</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Container */}
                <div className="bg-[#1E1E1E] rounded-3xl p-6 space-y-8 border border-white/5">

                    {/* Status Row */}
                    <div className="flex justify-between items-center border-b border-gray-800 pb-6">
                        <div>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-2">Status</p>
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                </span>
                                <span className="text-sm font-bold text-gray-200">Active • Valid</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Model</p>
                            <p className="text-sm font-bold text-white">Yamaha R15 V4</p>
                        </div>
                    </div>

                    {/* Personal Details Grid */}
                    <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Owner Name</p>
                            <p className="text-[13px] text-white font-bold">Arafat Rahman</p>
                        </div>
                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">VIN / Chassis</p>
                            <p className="text-[13px] text-white font-bold truncate">JMZ1029384...</p>
                        </div>

                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Reg. Date</p>
                            <p className="text-[13px] text-white font-bold">22 Mar 2022</p>
                        </div>
                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Expiry Date</p>
                            <p className="text-[13px] text-green-500 font-bold">21 Mar 2032</p>
                        </div>

                        <div className="col-span-2 mt-2">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Registered Address</p>
                            <p className="text-[13px] text-gray-300 leading-relaxed">Flat 4B, House 22, Road 11<br />Banani Model Town, Dhaka 1213</p>
                        </div>
                    </div>
                </div>

                {/* Attached Documents */}
                <div>
                    <p className="text-[11px] text-gray-500 font-black uppercase tracking-widest mb-4 px-1">Attached Documents</p>
                    <div className="space-y-3">
                        {/* Doc 1 */}
                        <div className="bg-[#1a1a1a] p-4 rounded-xl flex items-center justify-between border border-white/5 active:scale-[0.98] transition-transform">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                                    <span className="material-icons-round text-lg">picture_as_pdf</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-200">Registration_Cert.pdf</p>
                                    <p className="text-[10px] text-gray-500">1.8 MB • Verified</p>
                                </div>
                            </div>
                            <span className="material-icons-round text-gray-500">download</span>
                        </div>

                        {/* Doc 2 */}
                        <div className="bg-[#1a1a1a] p-4 rounded-xl flex items-center justify-between border border-white/5 active:scale-[0.98] transition-transform">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                                    <span className="material-icons-round text-lg">verified</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-200">Tax Token & Insurance</p>
                                    <p className="text-[10px] text-gray-500">Valid until 2024</p>
                                </div>
                            </div>
                            <span className="material-icons-round text-gray-500">chevron_right</span>
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                <div className="pt-4 flex justify-center pb-8">
                    <button className="flex items-center gap-3 bg-[#22c55e] hover:bg-[#16a34a] text-black px-8 py-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.3)] active:scale-95 transition-all w-full justify-center group">
                        <span className="material-icons-round text-lg">edit</span>
                        <span className="text-xs font-black uppercase tracking-[0.2em]">Update Info</span>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default RegistrationView;
