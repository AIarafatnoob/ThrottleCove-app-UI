import React from 'react';
import { Link } from 'react-router-dom';
import { useGarage } from '../context/GarageContext';

const DocumentVault: React.FC = () => {
    const { vehicles } = useGarage();

    return (
        <div className="w-full h-full flex flex-col">
            {/* Header - customized for overlay */}
            <header className="px-5 pt-6 pb-4 flex items-center justify-between">
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                    <span className="material-icons-round text-2xl">expand_more</span>
                </Link>
                <h1 className="text-sm font-bold uppercase tracking-widest text-gray-500">Document Vault</h1>
                <button className="text-white">
                    <span className="material-icons-round text-xl">search</span>
                </button>
            </header>


            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-32 rounded-t-[2.5rem] overflow-hidden">
                {/* Filter Section */}
                <div className="px-5 mb-8">
                    <p className="text-[10px] text-gray-500 mb-4 font-bold uppercase tracking-wider">Filter by vehicle</p>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                        <button className="flex items-center gap-2 bg-primary text-black pl-1 pr-5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shadow-glow transition-transform flex-shrink-0">
                            <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center">
                                <span className="material-icons-round text-lg">grid_view</span>
                            </div>
                            All Docs
                        </button>
                        {vehicles.map(vehicle => (
                            <button key={vehicle.id} className="flex items-center gap-3 bg-[#1C1C1E] text-gray-400 pl-1 pr-5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border border-white/5 flex-shrink-0 active:bg-white/10 transition-colors">
                                <img alt={vehicle.name} className="w-8 h-8 rounded-full object-cover" src={vehicle.image} />
                                {vehicle.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Alert Card */}
                <div className="mx-5 mb-10">
                    <div className="bg-[#1C1C1E] rounded-[2rem] p-5 shadow-[0_8px_30px_rgba(255,59,48,0.15)] border border-red-500/30 relative overflow-hidden group">
                        {/* Background Icon Watermark */}
                        <div className="absolute -bottom-8 -right-4 opacity-[0.05] pointer-events-none transition-transform duration-500 group-hover:scale-110">
                            <span className="material-icons-round text-[150px] text-red-500 transform -rotate-12">warning</span>
                        </div>

                        <div className="flex items-start gap-4 relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                                <span className="material-icons-round text-2xl">gpp_bad</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap gap-2 justify-between items-center mb-2">
                                    <h3 className="text-white font-bold text-sm">Insurance Expired</h3>
                                    <span className="text-[9px] bg-red-500 text-white px-2 py-1 rounded font-black uppercase tracking-wide">Action Required</span>
                                </div>
                                <p className="text-xs text-gray-400 mb-5 leading-relaxed">
                                    Policy #9983-22 for <span className="text-white font-bold">Honda Hornet</span> ended yesterday.
                                </p>
                                <button className="text-xs bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 active:scale-95 transition-all w-full sm:w-auto shadow-sm">
                                    Upload Renewal
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* List Sections */}
                <div className="flex flex-col gap-8">
                    {/* Legal & Registration */}
                    <div>
                        <div className="flex items-center justify-between px-6 mb-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">Legal & Registration</h3>
                            <button className="text-primary text-[10px] font-bold uppercase tracking-wider active:text-primary-dark transition-colors">View All</button>
                        </div>
                        <div className="flex flex-col gap-4 mx-5">
                            <Link to="/license" className="bg-[#1C1C1E] rounded-[1.5rem] p-4 flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer border border-white/5 hover:border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                                    <span className="material-icons-round text-2xl">badge</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-bold text-white mb-0.5 truncate">Driving License</h4>
                                    <p className="text-[11px] text-gray-500 truncate font-medium">Arafat Rahman • Valid until 2028</p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className="text-[9px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded font-black uppercase tracking-wider">Valid</span>
                                    <span className="material-icons-round text-gray-500 text-xl">more_horiz</span>
                                </div>
                            </Link>

                            <Link to="/registration" className="bg-[#1C1C1E] rounded-[1.5rem] p-4 flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer border border-white/5 hover:border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 shrink-0">
                                    <span className="material-icons-round text-2xl">description</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-bold text-white mb-0.5 truncate">Vehicle Registration (RC)</h4>
                                    <p className="text-[11px] text-gray-500 truncate font-medium">Suzuki V-Storm • Valid</p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className="text-[9px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded font-black uppercase tracking-wider">Valid</span>
                                    <span className="material-icons-round text-gray-500 text-xl">more_horiz</span>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Service Records */}
                    <div>
                        <div className="flex items-center justify-between px-6 mb-4">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">Service Records</h3>
                        </div>
                        <div className="flex flex-col gap-4 mx-5">
                            <div className="bg-[#1C1C1E] rounded-[1.5rem] p-4 flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer border border-white/5 hover:border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                                    <span className="material-icons-round text-2xl">receipt</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-bold text-white mb-0.5 truncate">Service Invoice #4092</h4>
                                    <p className="text-[11px] text-gray-500 truncate font-medium">Honda Hornet • 15 Oct 2023</p>
                                </div>
                                <button className="text-gray-400 hover:text-white transition-colors">
                                    <span className="material-icons-round text-2xl">download</span>
                                </button>
                            </div>

                            <div className="bg-[#1C1C1E] rounded-[1.5rem] p-4 flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer border border-white/5 hover:border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-gray-500/10 flex items-center justify-center text-gray-400 shrink-0">
                                    <span className="material-icons-round text-2xl">build</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-bold text-white mb-0.5 truncate">Part Replacement Log</h4>
                                    <p className="text-[11px] text-gray-500 truncate font-medium">Suzuki V-Storm • Brake Pads</p>
                                </div>
                                <button className="text-gray-400 hover:text-white transition-colors">
                                    <span className="material-icons-round text-2xl">chevron_right</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAB */}
            <div className="sticky bottom-6 flex justify-center z-40 pointer-events-none px-4 mt-auto">
                <button className="bg-primary hover:bg-primary-dark text-black font-black py-4 px-8 rounded-full shadow-glow flex items-center gap-2 text-xs uppercase tracking-widest transform active:scale-95 transition-all pointer-events-auto">
                    <span className="material-icons-round text-xl">add_a_photo</span>
                    <span>Upload New</span>
                </button>
            </div>

            {/* Ambient Background Gradient */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]" style={{ background: 'radial-gradient(circle at 50% -10%, rgba(0, 214, 86, 0.05), transparent 70%)' }}></div>
        </div>
    );
};

export default DocumentVault;
