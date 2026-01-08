import React from 'react';
import { Link } from 'react-router-dom';

const TaxTokenView: React.FC = () => {
    return (
        <div className="w-full pb-24 flex flex-col">
            {/* Header - standardized */}
            <div className="flex items-center justify-between px-6 pt-2 pb-6 flex-shrink-0">
                <Link to="/" className="text-gray-500 hover:text-white transition-colors">
                    <span className="material-icons-round text-3xl">expand_more</span>
                </Link>
                <div className="flex items-center gap-2 text-sm font-bold tracking-wider text-gray-400 uppercase">
                    <span className="material-icons-round text-base">receipt_long</span>
                    <span>Tax Token</span>
                </div>
                <button className="text-gray-500 hover:text-white transition-colors">
                    <span className="material-icons-round text-2xl">more_vert</span>
                </button>
            </div>

            <div className="px-5 mt-2 space-y-6">
                {/* Tax Token Card */}
                <div className="relative w-full aspect-[1.586/1] rounded-2xl overflow-hidden shadow-2xl group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#064e3b] via-[#022c22] to-black p-6 flex flex-col justify-between border border-white/5">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4 items-center">
                                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                                    <img alt="State Emblem" className="h-6 w-auto opacity-80 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTa82EPMAqJzSNC895W1qgdSgxrCIg0mlj4U5-mjQTKP2ZWyBxRTodM9KgFYvvTXtAYN7JBVD4LS-xpM4o7pJj3vxtSIDlRCVelh3OSvSjsMETPrA_5e52PRBz8mNI-stmgi7lVncuMs_cKn6hyCrLWPur0XLLYWAwzV1h22QyD020RatO7jvkicD9E-UismF7kMEQ5s3WgFh8LQcS-vJub6wUTyJSiM44MHAAd-gHxtnN00rA0JjstTcFbvAuA5n3mhfY4asGhg" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Motor Vehicle Tax</p>
                                    <p className="text-sm font-bold text-white tracking-wide">OFFICIAL RECEIPT</p>
                                </div>
                            </div>
                            <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                <span className="material-icons-round text-white/50 text-xl">refresh</span>
                            </button>
                        </div>
                        <div className="flex gap-5 items-end">
                            <div className="w-24 h-28 bg-white/5 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center shadow-lg relative">
                                <span className="material-icons-round text-6xl text-white/20">directions_car</span>
                            </div>
                            <div className="mb-2 w-full">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Registration No.</p>
                                        <p className="text-xl font-mono text-white tracking-[0.15em] font-medium shadow-black drop-shadow-md">DK-8829-XJ</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[9px] text-gray-500 uppercase tracking-wider font-bold mb-1">Valid Until</p>
                                        <p className="text-sm font-bold text-green-400">14 JAN 2030</p>
                                    </div>
                                </div>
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
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                </span>
                                <span className="text-sm font-bold text-green-500">Tax Paid • Valid</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Vehicle Class</p>
                            <p className="text-sm font-bold text-white">Motorcycle (Medium)</p>
                        </div>
                    </div>

                    {/* Personal Details Grid */}
                    <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Tax ID / Receipt No</p>
                            <p className="text-[13px] text-white font-bold">TX-2993-8821</p>
                        </div>
                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Payment Date</p>
                            <p className="text-[13px] text-white font-bold">15 Jan 2024</p>
                        </div>

                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Valid From</p>
                            <p className="text-[13px] text-white font-bold">15 Jan 2024</p>
                        </div>
                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Valid Until</p>
                            <p className="text-[13px] text-green-500 font-bold">14 Jan 2025</p>
                        </div>

                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Total Amount</p>
                            <p className="text-[13px] text-white font-bold">BDT 45.00</p>
                        </div>
                        <div className="col-span-1">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Collecting Bank</p>
                            <p className="text-[13px] text-white font-bold">City Bank Ltd.</p>
                        </div>

                        <div className="col-span-2 mt-2">
                            <p className="text-[10px] text-gray-500 font-medium mb-1">Registered Owner</p>
                            <p className="text-[13px] text-gray-200">Arafat Rahman</p>
                            <p className="text-[11px] text-gray-500">Flat 4B, House 22, Road 11, Dhaka</p>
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
                                    <p className="text-sm font-bold text-gray-200">Tax_Token_2024.pdf</p>
                                    <p className="text-[10px] text-gray-500">1.8 MB • Official Scan</p>
                                </div>
                            </div>
                            <span className="material-icons-round text-gray-500">download</span>
                        </div>

                        {/* Doc 2 */}
                        <div className="bg-[#1a1a1a] p-4 rounded-xl flex items-center justify-between border border-white/5 active:scale-[0.98] transition-transform">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                                    <span className="material-icons-round text-lg">receipt</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-200">Payment_Slip.jpg</p>
                                    <p className="text-[10px] text-gray-500">Bank Receipt</p>
                                </div>
                            </div>
                            <span className="material-icons-round text-gray-500">chevron_right</span>
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                <div className="pt-4 flex justify-center pb-8">
                    <button className="flex items-center gap-3 bg-[#22c55e] hover:bg-[#16a34a] text-black px-8 py-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.3)] active:scale-95 transition-all w-full justify-center group">
                        <span className="material-icons-round text-lg group-hover:rotate-180 transition-transform duration-500">refresh</span>
                        <span className="text-xs font-black uppercase tracking-[0.2em]">Renew Token</span>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default TaxTokenView;
