import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ServiceType {
    id: string;
    label: string;
    icon: string;
}

type ViewMode = 'book' | 'log';

const ServiceEntry: React.FC = () => {
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState<ViewMode>('log');
    const [selectedServiceType, setSelectedServiceType] = useState<string>('general');
    const [formData, setFormData] = useState({
        date: '10/24/2023',
        time: '10:00 AM',
        provider: '',
        odometer: '12,500',
        totalCost: '0.00',
        notes: ''
    });

    const serviceTypes: ServiceType[] = [
        { id: 'general', label: 'General Service', icon: 'build' },
        { id: 'oil', label: 'Oil Change', icon: 'oil_barrel' },
        { id: 'tire', label: 'Tire Replace', icon: 'tire_repair' },
        { id: 'wash', label: 'Wash & Detail', icon: 'local_car_wash' }
    ];

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSaveLogEntry = () => {
        console.log('Saving log entry:', { serviceType: selectedServiceType, ...formData });
        navigate('/service');
    };

    const handleBookService = () => {
        console.log('Booking service:', { serviceType: selectedServiceType, date: formData.date, time: formData.time, provider: formData.provider });
        navigate('/service');
    };

    return (
        <div className="w-full h-full flex flex-col">
            {/* Header */}
            <header className="pt-6 pb-6 px-5 flex items-center justify-center relative flex-shrink-0">
                <button
                    onClick={() => navigate(-1)}
                    className="absolute left-5 w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                >
                    <span className="material-icons text-2xl">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold text-white">Service</h1>
            </header>

            {/* Main Content */}
            <main className="flex-1 px-5 pb-8 overflow-y-auto no-scrollbar rounded-t-[2.5rem] overflow-hidden">
                {/* Vehicle Info Card */}
                <div className="bg-[#121212] rounded-2xl p-4 mb-6 flex items-center justify-between border border-gray-800">
                    <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-800">
                            <img
                                alt="Honda Hornet"
                                className="w-full h-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCClXRu9bZ0ZGGteTi9VWbEIDX_B2NJe5UfbKcNEy2Oa_0do310JvM2o81rGc4jwT1zFjG3XrHmJrAr7-gK-HsQrkH6N04L2_FEmPycY322R8Fy08PRdLoxvmVCAQCZwnd8ZaWGwvBbVIN1b22mTJQYoFKVYHtjb-JvMw9tNV6cg4onSuHqcrneW3JKS9RE5e5jogOi5SSLDzaqBMvf5vwFuvIT8M_9Y2_t2hNho_rgcuOfHSli9RnWnjFyVTLOxV8ZpFDcYjhu3Q"
                            />
                        </div>
                        <div>
                            <h3 className="font-bold text-base text-white">KYLO</h3>
                            <p className="text-xs text-gray-400">Honda Hornet 160r</p>
                        </div>
                    </div>
                    <div className="px-3 py-1.5 bg-primary/20 border border-primary rounded-lg">
                        <span className="text-xs font-bold text-primary uppercase tracking-wide">Active</span>
                    </div>
                </div>

                {/* View Toggle Buttons */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <button
                        onClick={() => setViewMode('book')}
                        className={`font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center border ${viewMode === 'book'
                            ? 'bg-primary text-black border-primary'
                            : 'bg-[#1C1C1C] hover:bg-[#252525] text-white border-gray-800'
                            }`}
                    >
                        Book Service
                    </button>
                    <button
                        onClick={() => setViewMode('log')}
                        className={`font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center border ${viewMode === 'log'
                            ? 'bg-primary text-black border-primary'
                            : 'bg-[#121212] hover:bg-[#1E1E1E] text-white border-gray-800'
                            }`}
                    >
                        Add Log Entry
                    </button>
                </div>

                {/* Service Type Section */}
                <div className="mb-6">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Service Type</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {serviceTypes.map((service) => (
                            <button
                                key={service.id}
                                onClick={() => setSelectedServiceType(service.id)}
                                className={`py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wide transition-all active:scale-95 flex items-center justify-center gap-2 ${selectedServiceType === service.id
                                    ? 'bg-primary text-black border-2 border-primary'
                                    : 'bg-[#121212] text-white border border-gray-800 hover:bg-[#1E1E1E]'
                                    }`}
                            >
                                <span className="material-icons text-base">{service.icon}</span>
                                {service.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Conditional Content Based on View Mode */}
                {viewMode === 'book' ? (
                    /* BOOK SERVICE VIEW */
                    <>
                        <div className="mb-6">
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Appointment Details</h2>
                            <div className="bg-[#121212] rounded-2xl p-5 border border-gray-800 space-y-5">
                                {/* Date and Time */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Date</label>
                                        <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                            <span className="material-icons text-gray-400 text-sm">calendar_today</span>
                                            <input
                                                type="text"
                                                value={formData.date}
                                                onChange={(e) => handleInputChange('date', e.target.value)}
                                                className="bg-transparent text-sm font-semibold text-white focus:outline-none flex-1"
                                                placeholder="MM/DD/YYYY"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Time</label>
                                        <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                            <span className="material-icons text-gray-400 text-sm">schedule</span>
                                            <input
                                                type="text"
                                                value={formData.time}
                                                onChange={(e) => handleInputChange('time', e.target.value)}
                                                className="bg-transparent text-sm font-semibold text-white focus:outline-none flex-1"
                                                placeholder="00:00 AM"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div>
                                    <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Location</label>
                                    <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                        <span className="material-icons text-gray-400 text-sm">location_on</span>
                                        <input
                                            type="text"
                                            value={formData.provider}
                                            onChange={(e) => handleInputChange('provider', e.target.value)}
                                            className="bg-transparent text-sm font-semibold text-gray-500 focus:text-white focus:outline-none flex-1"
                                            placeholder="e.g. MotoFix, Dhanmondi"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Estimated Cost - Separate Card */}
                        <div className="mb-6">
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Estimated Cost</h2>
                            <div className="bg-[#141414] rounded-2xl p-6 border border-gray-800 text-center">
                                <div className="flex items-center justify-center gap-3">
                                    <span className="material-icons text-primary text-2xl">payments</span>
                                    <span className="text-3xl font-black text-primary">BDT 400</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-3">Based on selected service type</p>
                            </div>
                        </div>

                        {/* Notes Section */}
                        <div className="mb-6">
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Special Instructions</h2>
                            <div className="bg-[#1C1C1C] rounded-2xl p-4 border border-gray-800">
                                <textarea
                                    value={formData.notes}
                                    onChange={(e) => handleInputChange('notes', e.target.value)}
                                    className="w-full bg-transparent text-sm text-gray-500 focus:text-white focus:outline-none resize-none"
                                    rows={3}
                                    placeholder="Any specific requests or concerns..."
                                />
                            </div>
                        </div>

                        {/* Book Button */}
                        <button
                            onClick={handleBookService}
                            className="w-full bg-primary hover:bg-primary/90 text-black font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-95 text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                        >
                            <span className="material-icons text-lg">event_available</span>
                            Confirm Booking
                        </button>
                    </>
                ) : (
                    /* ADD LOG ENTRY VIEW */
                    <>
                        <div className="mb-6">
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Service Information</h2>
                            <div className="bg-[#121212] rounded-2xl p-5 border border-gray-800 space-y-5">
                                {/* Date and Time */}
                                <div className="grid grid-cols-2 gap-4 relative">
                                    <div>
                                        <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Date</label>
                                        <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                            <span className="material-icons text-gray-400 text-sm">calendar_today</span>
                                            <input
                                                type="text"
                                                value={formData.date}
                                                onChange={(e) => handleInputChange('date', e.target.value)}
                                                className="bg-transparent text-sm font-semibold text-white focus:outline-none flex-1"
                                                placeholder="MM/DD/YYYY"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Time</label>
                                        <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                            <span className="material-icons text-gray-400 text-sm">schedule</span>
                                            <input
                                                type="text"
                                                value={formData.time}
                                                onChange={(e) => handleInputChange('time', e.target.value)}
                                                className="bg-transparent text-sm font-semibold text-white focus:outline-none flex-1"
                                                placeholder="00:00 AM"
                                            />
                                        </div>
                                    </div>
                                    {/* Camera Icon */}
                                    <button className="absolute -top-1 -right-1 w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 active:scale-95 transition-transform">
                                        <span className="material-icons text-black text-xl">photo_camera</span>
                                    </button>
                                </div>

                                {/* Service Provider */}
                                <div>
                                    <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Service Provider</label>
                                    <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                        <span className="material-icons text-gray-400 text-sm">store</span>
                                        <input
                                            type="text"
                                            value={formData.provider}
                                            onChange={(e) => handleInputChange('provider', e.target.value)}
                                            className="bg-transparent text-sm font-semibold text-gray-500 focus:text-white focus:outline-none flex-1"
                                            placeholder="e.g. MotoFix or Self"
                                        />
                                    </div>
                                </div>

                                {/* Odometer and Total Cost */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Odometer (KM)</label>
                                        <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                            <span className="material-icons text-gray-400 text-sm">speed</span>
                                            <input
                                                type="text"
                                                value={formData.odometer}
                                                onChange={(e) => handleInputChange('odometer', e.target.value)}
                                                className="bg-transparent text-sm font-semibold text-white focus:outline-none flex-1"
                                                placeholder="0"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-gray-400 uppercase font-bold block mb-2">Total Cost</label>
                                        <div className="flex items-center gap-2 pb-2 border-b border-gray-700">
                                            <span className="material-icons text-gray-400 text-sm">payments</span>
                                            <input
                                                type="text"
                                                value={formData.totalCost}
                                                onChange={(e) => handleInputChange('totalCost', e.target.value)}
                                                className="bg-transparent text-sm font-semibold text-gray-500 focus:text-white focus:outline-none flex-1"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Notes Section */}
                        <div className="mb-6">
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Notes</h2>
                            <div className="bg-[#121212] rounded-2xl p-4 border border-gray-800">
                                <textarea
                                    value={formData.notes}
                                    onChange={(e) => handleInputChange('notes', e.target.value)}
                                    className="w-full bg-transparent text-sm text-gray-500 focus:text-white focus:outline-none resize-none"
                                    rows={3}
                                    placeholder="Add any details about the service..."
                                />
                            </div>
                        </div>

                        {/* Save Button */}
                        <button
                            onClick={handleSaveLogEntry}
                            className="w-full bg-primary hover:bg-primary/90 text-black font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-95 text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                        >
                            <span className="material-icons text-lg">add_circle</span>
                            Save Log Entry
                        </button>
                    </>
                )}
            </main>
        </div>
    );
};

export default ServiceEntry;
