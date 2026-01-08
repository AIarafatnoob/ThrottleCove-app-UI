import React from 'react';
import { Link } from 'react-router-dom';
import { useGarage } from '../context/GarageContext';
import StackedVehicleCard from '../components/ui/StackedVehicleCard';

const ServiceLog: React.FC = () => {
    const { vehicles, currentVehicleId, setCurrentVehicleId, getCurrentVehicle } = useGarage();
    const currentVehicle = getCurrentVehicle();

    if (!currentVehicle) return null;

    return (
        <div className="w-full h-full flex flex-col">
            {/* Header adapted for overlay */}
            <div className="flex items-center justify-between px-6 pt-6 pb-6 flex-shrink-0">
                <Link to="/" className="text-gray-500 hover:text-white transition-colors">
                    <span className="material-icons-round text-3xl">expand_more</span>
                </Link>
                <div className="flex items-center gap-2 text-sm font-bold tracking-wider text-gray-400 uppercase">
                    <span className="material-icons-round text-base">receipt_long</span>
                    <span>Service Log</span>
                </div>
                <button className="text-gray-500 hover:text-white transition-colors">
                    <span className="material-icons-round text-2xl">filter_list</span>
                </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 px-5 space-y-6 overflow-y-auto no-scrollbar pb-32 rounded-t-[2.5rem] overflow-hidden">

                {/* Stacked Vehicle Card */}
                <StackedVehicleCard
                    vehicles={vehicles}
                    currentVehicleId={currentVehicleId}
                    onVehicleSelect={setCurrentVehicleId}
                />

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 relative z-10">
                    <div className="bg-[#121212] p-4 rounded-2xl border border-white/5">
                        <p className="text-[10px] uppercase text-gray-500 mb-1 font-semibold">Total Cost (YTD)</p>
                        <p className="text-xl font-bold text-white">BDT {currentVehicle.totalCostYtd.toFixed(2)}</p>
                    </div>
                    <div className="bg-[#121212] p-4 rounded-2xl border border-white/5">
                        <p className="text-[10px] uppercase text-gray-500 mb-1 font-semibold">Last Service</p>
                        <p className="text-xl font-bold text-white">{currentVehicle.lastServiceDate}</p>
                    </div>
                </div>

                {/* History Section */}
                <div className="relative z-10">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">History</h3>

                    {currentVehicle.serviceHistory.length === 0 ? (
                        <div className="text-center py-10">
                            <p className="text-gray-500 text-sm">No service records found.</p>
                        </div>
                    ) : (
                        currentVehicle.serviceHistory.map((record, index) => (
                            <div key={record.id} className="relative pl-8 pb-10 border-l-2 border-dashed border-gray-300 dark:border-gray-800 last:border-0 last:pb-0">
                                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full ${index === 0 ? 'bg-primary' : 'bg-gray-600'} ring-4 ring-background-light dark:ring-background-dark`}></div>
                                <div className="flex flex-col gap-1 mb-3">
                                    <span className={`text-xs font-bold ${index === 0 ? 'text-primary' : 'text-gray-500'} uppercase tracking-wide`}>
                                        {record.displayDate}
                                    </span>
                                </div>
                                <div className="bg-[#121212] rounded-2xl p-4 shadow-sm border border-white/5 group hover:border-primary/30 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className={`material-icons-round ${record.iconColorClass} text-xl`}>{record.icon}</span>
                                            <h4 className="text-base font-bold text-white">{record.type}</h4>
                                        </div>
                                        <span className="text-base font-bold text-white">BDT {record.cost.toFixed(2)}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">
                                        {record.description}
                                    </p>
                                    <div className="flex gap-2 flex-wrap">
                                        {record.tags.map(tag => (
                                            <span key={tag} className="px-2 py-1 rounded bg-black/30 text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}

                    <div className="pl-8 pb-8">
                        <p className="text-xs text-gray-500 italic">Start of records</p>
                    </div>

                </div>

            </div>

            {/* FAB - Fixed inside the sheet/modal view at bottom */}
            <div className="sticky bottom-6 left-0 right-0 px-4 mt-auto z-30">
                <Link to="/service-entry" className="w-full bg-primary hover:bg-primary-dark text-black font-bold py-4 px-6 rounded-2xl shadow-glow shadow-primary/40 flex items-center justify-center gap-2 transition-all transform active:scale-95 group">
                    <span className="material-icons-round font-bold group-hover:rotate-90 transition-transform">add</span>
                    <span className="uppercase tracking-wider text-sm">Add Service Entry</span>
                </Link>
            </div>
        </div>
    );
};

export default ServiceLog;
