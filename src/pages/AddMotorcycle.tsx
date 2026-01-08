import React from 'react';
import { useNavigate } from 'react-router-dom';

const AddMotorcycle: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="max-w-md mx-auto min-h-screen bg-black text-white font-sans flex flex-col pb-10">
            {/* Header */}
            <header className="px-5 pt-8 pb-6 flex items-center justify-center relative">
                <button
                    onClick={() => navigate(-1)}
                    className="absolute left-5 w-10 h-10 rounded-full bg-surface-dark flex items-center justify-center text-white active:scale-95 transition-all"
                >
                    <span className="material-icons-round">arrow_back</span>
                </button>
                <h1 className="text-xl font-black tracking-tight">Add Motorcycle</h1>
            </header>

            <div className="flex-1 px-5 overflow-y-auto no-scrollbar rounded-t-[2.5rem] overflow-hidden">
                {/* Photo Upload Section */}
                <div className="relative mb-8 mt-4">
                    <div className="w-full aspect-[16/10] rounded-[2rem] border-2 border-dashed border-gray-800 bg-surface-dark flex flex-col items-center justify-center text-center p-6 cursor-pointer hover:border-primary/50 transition-colors group">
                        <div className="w-16 h-16 rounded-full bg-gray-800/50 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                            <span className="material-icons-round text-3xl text-gray-500 group-hover:text-primary transition-colors">add_a_photo</span>
                        </div>
                        <h3 className="text-sm font-bold mb-1">Upload Photo</h3>
                        <p className="text-[10px] text-gray-500 font-medium">JPG, PNG up to 10MB</p>
                    </div>
                    <button className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                        <span className="material-icons-round text-lg">edit</span>
                    </button>
                </div>

                {/* Details Section */}
                <div className="mb-8">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4 px-1">Details</h2>
                    <div className="bg-surface-dark rounded-[2rem] p-6 space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Nickname</label>
                            <div className="relative group">
                                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg group-focus-within:text-primary transition-colors">business_center</span>
                                <input
                                    type="text"
                                    placeholder="e.g. The Beast"
                                    className="w-full bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white placeholder:text-gray-600 focus:outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Brand</label>
                            <div className="relative group">
                                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg group-focus-within:text-primary transition-colors">verified</span>
                                <input
                                    type="text"
                                    placeholder="e.g. Yamaha"
                                    className="w-full bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white placeholder:text-gray-600 focus:outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Make & Model</label>
                            <div className="relative group">
                                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg group-focus-within:text-primary transition-colors">motorcycle</span>
                                <input
                                    type="text"
                                    placeholder="e.g. MT-07"
                                    className="w-full bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white placeholder:text-gray-600 focus:outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Engine Capacity (CC)</label>
                            <div className="relative group">
                                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg group-focus-within:text-primary transition-colors">bolt</span>
                                <input
                                    type="text"
                                    placeholder="e.g. 689"
                                    className="w-full bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white placeholder:text-gray-600 focus:outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">VIN</label>
                            <div className="relative group">
                                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg group-focus-within:text-primary transition-colors">fingerprint</span>
                                <input
                                    type="text"
                                    placeholder="17-CHARACTER VIN"
                                    className="w-full bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white placeholder:text-gray-600 focus:outline-none transition-all uppercase"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="mb-12">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4 px-1">Stats</h2>
                    <div className="bg-surface-dark rounded-[2rem] p-6">
                        <div className="flex gap-4">
                            <div className="flex-1 space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Year</label>
                                <input
                                    type="text"
                                    placeholder="2024"
                                    className="w-full bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl py-4 px-6 text-center text-sm font-black text-white placeholder:text-gray-600 focus:outline-none transition-all"
                                />
                            </div>
                            <div className="flex-1 space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Odometer (KM)</label>
                                <input
                                    type="text"
                                    placeholder="0"
                                    className="w-full bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl py-4 px-6 text-center text-sm font-black text-white placeholder:text-gray-600 focus:outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="px-5">
                <button className="w-full bg-primary py-5 rounded-full flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-95 transition-all">
                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center">
                        <span className="material-icons-round text-primary text-sm">check</span>
                    </div>
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-black">Save Motorcycle</span>
                </button>
            </div>
        </div>
    );
};

export default AddMotorcycle;
