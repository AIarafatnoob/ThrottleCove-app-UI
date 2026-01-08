import React from 'react';
import { Link } from 'react-router-dom';

import emblem from '../assets/Emblem.svg';

const Garage: React.FC = () => {
    return (
        <div className="w-full h-full flex flex-col">
            <header className="pt-14 pb-6 px-5 flex items-center justify-between bg-background-light dark:bg-background-dark">
                <Link to="/" className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20 p-0.5">
                            <img alt="Profile Picture" className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhW_vWNtBxwR58CQzIQovvGddh-uc4HNr1orVrOwHAVyihHwbGNYm6TbWFX7rODpZZY--aTj7W8PZi5yOZzIR1K0fu5_-_LOdr7JhjSChW6OhP-uwxMOGgOY7tg1N0kQ84qm-kvOrTyJV2stu49Z3-Q5kcz300ZPgDTpob4tCR0j4PafXimADR4GY3lYVCxlQS7aeXR1_3cPFm-v-cpgpvjmO2fqOSR0UsjYhm5kRniDxl3AsTL1DwZgw9DIn2wV4BfVEzbZucdQ" />
                        </div>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Welcome Back!</p>
                        <h1 className="text-lg font-bold leading-tight">Arafat Rahman</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Road Captain • Silver</p>
                    </div>
                </Link>
                <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white active:scale-95 transition-all border border-white/10 overflow-hidden">
                    <img src={emblem} alt="ThrottleCove Emblem" className="w-full h-full object-cover" />
                </button>
            </header>

            <main className="flex-1 bg-white dark:bg-surface-dark rounded-t-[2.5rem] px-5 pb-24 relative shadow-[0_-5px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_-5px_30px_rgba(255,255,255,0.05)] overflow-y-auto no-scrollbar overflow-hidden">
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div className="flex items-center justify-center gap-4 mb-8 mt-2">
                    <Link to="/" className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
                        <span className="material-icons text-xl">arrow_back_ios</span>
                    </Link>
                    <h2 className="text-lg font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200">Your Garage</h2>
                    <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
                        <span className="material-icons text-xl">arrow_forward_ios</span>
                    </button>
                </div>

                <div className="space-y-5 -mx-5">
                    <div className="bg-gray-50 dark:bg-surface-dark-2 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-start mb-4">
                            <Link to="/bike/kylo" className="flex gap-3">
                                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-800">
                                    <img alt="Honda Hornet" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANLniUd5e7cZ_kOZDtylgv3XfIeyFTL-LVvqcKTqMg54OKTAeIp3NJsr3nkDOMMawccTDgAuJmhThJBKmiYEwkAYjbUAfB7u86jSsFCeDUwiNa9fBlHytMd2SUFozIL7KNJKltpwShuqm2rCegEv9ohsZiD89V0aEk63gC9cr6tfHE6VncE4E11qQ0lJHSG81rpn4iid0nBendJhwJeCj5xJrJfueUCQ-SR56KPSBweKq85fgFnpivLsjFGi-F387q0pDAx7sOnQ" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg dark:text-white">KYLO</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Honda Hornet 160r</p>
                                </div>
                            </Link>
                            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                                <span className="material-icons text-lg">more_vert</span>
                            </button>
                        </div>
                        <div className="bg-gray-200 dark:bg-[#2C2C2C] rounded-xl py-4 px-6 text-center mb-5 mx-2">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Odometer</p>
                            <div className="flex items-baseline justify-center gap-1">
                                <span className="text-2xl font-bold dark:text-white">4,000</span>
                                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">KM</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 px-2">
                            <Link to="/service-entry" className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-full text-sm uppercase tracking-wide shadow-glow transition-all active:scale-95 flex items-center justify-center">
                                Service
                            </Link>
                            <button className="bg-white hover:bg-gray-50 dark:bg-white dark:hover:bg-gray-200 text-black font-bold py-3 px-4 rounded-full text-sm uppercase tracking-wide transition-all active:scale-95">
                                Update KM
                            </button>
                        </div>
                    </div>
                </div>

                <div className="fixed bottom-8 left-0 right-0 flex justify-center z-10">
                    <Link to="/add-motorcycle" className="bg-white hover:bg-gray-50 dark:bg-white dark:hover:bg-gray-200 text-black font-extrabold py-3 px-8 rounded-full shadow-lg text-xs uppercase tracking-widest flex items-center gap-2 transform transition-all active:scale-95">
                        Add Motorcycle
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default Garage;
