import React from 'react';
import { Link } from 'react-router-dom';
import emblem from '../assets/Emblem.svg';

const BikeDetails: React.FC = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-white h-full flex justify-center font-sans antialiased transition-colors duration-200 max-w-md mx-auto relative overflow-hidden">
            <div className="w-full flex flex-col h-full">
                <header className="px-5 pt-14 pb-4 flex items-center justify-between flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <Link to="/" className="relative">
                            <img alt="User Avatar" className="w-12 h-12 rounded-full border-2 border-white dark:border-gray-700 object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb_PbDW9Vnfjg-NQi5m4fXcamVyPJoG3xhpiRJgA-egi0YdnW-F50vXnGuv4AkhkoC_gg2Fsry_x7QLs-nnLCHKuDjpWiQB_0tobOJgImWwXAON3S-C4hqxbd7w_-Zi2EIu6z92bf7J4s6-1-2ACqL_mnkWAMAJlqGphijg_8aVEQ5NZqHVhIypwP1qkSyr6ZPBTUmRgak3fUaQf8OytNqRs2EEjBFGuFkKCynQPkGGsDYoNauSHy-qGT8EM60_9olV5UIAZx0fA" />
                        </Link>
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Welcome Back!</p>
                            <h1 className="text-lg font-bold leading-tight">Arafat Rahman</h1>
                        </div>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white active:scale-95 transition-all border border-white/10 overflow-hidden">
                        <img src={emblem} alt="ThrottleCove Emblem" className="w-full h-full object-cover" />
                    </button>
                </header>

                <div className="flex-1 px-4 overflow-y-auto no-scrollbar pb-10 rounded-t-[2.5rem] overflow-hidden">
                    <div className="bg-card-light dark:bg-card-dark rounded-3xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-800 relative">
                        <div className="relative h-56 w-full">
                            <img alt="Motorcycle" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANLniUd5e7cZ_kOZDtylgv3XfIeyFTL-LVvqcKTqMg54OKTAeIp3NJsr3nkDOMMawccTDgAuJmhThJBKmiYEwkAYjbUAfB7u86jSsFCeDUwiNa9fBlHytMd2SUFozIL7KNJKltpwShuqm2rCegEv9ohsZiD89V0aEk63gC9cr6tfHE6VncE4E11qQ0lJHSG81rpn4iid0nBendJhwJeCj5xJrJfueUCQ-SR56KPSBweKq85fgFnpivLsjFGi-F387q0pDAx7sOnQ" />
                            <div className="absolute top-4 left-4 text-white drop-shadow-md">
                                <h2 className="text-2xl font-black tracking-wide">KYLO</h2>
                                <p className="text-xs opacity-90 font-medium">Honda Hornet 160r</p>
                            </div>
                        </div>

                        <div className="p-5 space-y-6">
                            <div className="flex justify-evenly items-center text-center px-4">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase text-gray-500 font-semibold tracking-wider mb-1">Services</span>
                                    <span className="text-lg font-bold">4</span>
                                </div>
                                <div className="w-px h-8 bg-gray-300 dark:bg-gray-700"></div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase text-gray-500 font-semibold tracking-wider mb-1">Odometer</span>
                                    <span className="text-lg font-bold">4,000 KM</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Link to="/service-entry" className="bg-primary hover:bg-primary-dark text-black font-bold text-sm py-3 rounded-full shadow-glow flex items-center justify-center">
                                    SERVICE
                                </Link>
                                <button className="bg-white dark:bg-gray-100 text-gray-900 font-bold text-sm py-3 rounded-full shadow-md">
                                    UPDATE KM
                                </button>
                            </div>

                            <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                                <Link to="/certificate" className="w-full bg-surface-dark-2/50 hover:bg-surface-dark-2 text-primary font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                                    <span className="material-icons-round">description</span>
                                    Resale Certificate
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BikeDetails;
