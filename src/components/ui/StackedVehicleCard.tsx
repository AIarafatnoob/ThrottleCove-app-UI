import React, { useState, useRef, useEffect } from 'react';
import type { InterfaceVehicle } from '../../context/GarageContext';

interface StackedVehicleCardProps {
    vehicles: InterfaceVehicle[];
    currentVehicleId: string;
    onVehicleSelect: (id: string) => void;
}

const StackedVehicleCard: React.FC<StackedVehicleCardProps> = ({ vehicles, currentVehicleId, onVehicleSelect }) => {
    const [expanded, setExpanded] = useState(false);
    const pressTimer = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Get current vehicle and sorted list (current first)
    // Actually for screen display we probably want to keep the list stable but just highlight selection, 
    // OR move selected to top. The request says "stacks the selected vehicle on top".
    const currentVehicle = vehicles.find(v => v.id === currentVehicleId) || vehicles[0];

    const handlePressStart = () => {
        pressTimer.current = setTimeout(() => {
            setExpanded(true);
        }, 500); // 500ms long press
    };

    const handlePressEnd = () => {
        if (pressTimer.current) {
            clearTimeout(pressTimer.current);
        }
    };

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setExpanded(false);
            }
        };

        if (expanded) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [expanded]);


    const handleSelect = (id: string) => {
        onVehicleSelect(id);
        setExpanded(false);
    };

    // If only 1 vehicle, just show simple card
    if (vehicles.length <= 1) {
        return <SingleVehicleCard vehicle={currentVehicle} />;
    }

    return (
        <div
            ref={containerRef}
            className="relative z-20 select-none pb-4" // pb-4 to give space for stack effect
        >
            {/* Expanded List (Dropdown style) */}
            <div
                className={`
                    absolute top-0 left-0 right-0 z-30
                    flex flex-col gap-2 
                    transition-all duration-300 ease-in-out
                    ${expanded ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'}
                `}
            >
                {vehicles.map((vehicle) => (
                    <div
                        key={vehicle.id}
                        onClick={() => handleSelect(vehicle.id)}
                        className={`
                            bg-[#121212] rounded-3xl p-4 shadow-xl flex items-center gap-4 border cursor-pointer
                            ${currentVehicleId === vehicle.id ? 'border-primary' : 'border-white/5 hover:border-white/20'}
                        `}
                    >
                        <img
                            alt={vehicle.name}
                            className="w-16 h-16 rounded-2xl object-cover border border-gray-700"
                            src={vehicle.image}
                        />
                        <div className="flex-1">
                            <h2 className="text-lg font-bold leading-tight text-white">{vehicle.name}</h2>
                            <p className="text-xs text-gray-500">{vehicle.model}</p>
                        </div>
                        {currentVehicleId === vehicle.id && (
                            <span className="material-icons-round text-primary">check_circle</span>
                        )}
                    </div>
                ))}

                {/* Close handle/indicator when expanded */}
                <div
                    className="flex justify-center pt-2 cursor-pointer"
                    onClick={() => setExpanded(false)}
                >
                    <span className="material-icons-round text-gray-500">expand_less</span>
                </div>
            </div>

            {/* Collapsed Stack View */}
            <div
                className={`relative transition-opacity duration-300 ${expanded ? 'opacity-0' : 'opacity-100'}`}
                onMouseDown={handlePressStart}
                onMouseUp={handlePressEnd}
                onMouseLeave={handlePressEnd}
                onTouchStart={handlePressStart}
                onTouchEnd={handlePressEnd}
            >
                {/* Visual Stack Effect Cards (Behind) */}
                <div className="absolute top-2 left-2 right-2 h-full bg-[#121212]/50 rounded-3xl border border-white/5 -z-10 scale-[0.96]"></div>
                <div className="absolute top-4 left-4 right-4 h-full bg-[#121212]/20 rounded-3xl border border-white/5 -z-20 scale-[0.92]"></div>

                {/* Main Top Card */}
                <div className="bg-[#121212] rounded-3xl p-4 shadow-soft flex items-center gap-4 border border-white/5 cursor-pointer active:scale-[0.98] transition-all">
                    <img
                        alt={currentVehicle.name}
                        className="w-16 h-16 rounded-2xl object-cover border border-gray-700"
                        src={currentVehicle.image}
                    />
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-lg font-bold leading-tight text-white">{currentVehicle.name}</h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{currentVehicle.model}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Odometer</p>
                                <p className="text-sm font-bold text-primary">{currentVehicle.odometer?.toLocaleString()} km</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Hint text if user hasn't discovered it yet? Optional. */}
                {vehicles.length > 1 && (
                    <div className="absolute -bottom-5 w-full text-center">
                        <span className="text-[10px] text-gray-600 bg-black/50 px-2 rounded-full">Hold to switch</span>
                    </div>
                )}
            </div>
        </div>
    );
};

const SingleVehicleCard: React.FC<{ vehicle: InterfaceVehicle }> = ({ vehicle }) => {
    return (
        <div className="bg-[#121212] rounded-3xl p-4 shadow-soft flex items-center gap-4 border border-white/5">
            <img
                alt={vehicle.name}
                className="w-16 h-16 rounded-2xl object-cover border border-gray-700"
                src={vehicle.image}
            />
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-lg font-bold leading-tight text-white">{vehicle.name}</h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{vehicle.model}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Odometer</p>
                        <p className="text-sm font-bold text-primary">{vehicle.odometer?.toLocaleString()} km</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StackedVehicleCard;
