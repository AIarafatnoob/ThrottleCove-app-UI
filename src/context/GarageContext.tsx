import React, { createContext, useContext, useState, type ReactNode } from 'react';

export interface InterfaceServiceRecord {
    id: string;
    date: string; // ISO date string or "Today, Oct 24" format for now
    displayDate: string; // "Today, Oct 24", "Aug 15, 2023"
    type: string;
    cost: number;
    description: string;
    tags: string[];
    icon: string;
    iconColorClass: string;
}

export interface InterfaceVehicle {
    id: string;
    name: string;
    model: string;
    image: string;
    odometer: number;
    year: string;
    totalCostYtd: number;
    lastServiceDate: string;
    serviceHistory: InterfaceServiceRecord[];
}

interface GarageContextType {
    vehicles: InterfaceVehicle[];
    currentVehicleId: string;
    setCurrentVehicleId: (id: string) => void;
    getCurrentVehicle: () => InterfaceVehicle | undefined;
    getVehicleById: (id: string) => InterfaceVehicle | undefined;
}

const GarageContext = createContext<GarageContextType | undefined>(undefined);

// Mock Data
const MOCK_VEHICLES: InterfaceVehicle[] = [
    {
        id: 'kylo',
        name: 'KYLO',
        model: 'Honda Hornet 160r',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANLniUd5e7cZ_kOZDtylgv3XfIeyFTL-LVvqcKTqMg54OKTAeIp3NJsr3nkDOMMawccTDgAuJmhThJBKmiYEwkAYjbUAfB7u86jSsFCeDUwiNa9fBlHytMd2SUFozIL7KNJKltpwShuqm2rCegEv9ohsZiD89V0aEk63gC9cr6tfHE6VncE4E11qQ0lJHSG81rpn4iid0nBendJhwJeCj5xJrJfueUCQ-SR56KPSBweKq85fgFnpivLsjFGi-F387q0pDAx7sOnQ',
        odometer: 4000,
        year: '2019',
        totalCostYtd: 450.00,
        lastServiceDate: '24 Oct',
        serviceHistory: [
            {
                id: 's1',
                date: '2023-10-24',
                displayDate: 'Today, Oct 24',
                type: 'General Service',
                cost: 120.00,
                description: 'Regular maintenance checkup. Engine oil replacement and chain lubrication included.',
                tags: ['Oil Change', 'Filters', 'Chain Lube'],
                icon: 'build_circle',
                iconColorClass: 'text-primary'
            },
            {
                id: 's2',
                date: '2023-08-15',
                displayDate: 'Aug 15, 2023',
                type: 'Tyre Replacement',
                cost: 85.00,
                description: 'Rear tyre replaced due to puncture wear. Wheel alignment done.',
                tags: ['Rear Tyre', 'Alignment'],
                icon: 'tire_repair',
                iconColorClass: 'text-red-500'
            },
            {
                id: 's3',
                date: '2023-05-02',
                displayDate: 'May 02, 2023',
                type: 'Battery Check',
                cost: 25.00,
                description: 'Routine electrical system check. Battery voltage tested OK.',
                tags: ['Inspection'],
                icon: 'electric_bolt',
                iconColorClass: 'text-yellow-500'
            }
        ]
    },
    {
        id: 'dagger',
        name: 'Dagger',
        model: 'Suzuki V-Storm',
        image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=2070&auto=format&fit=crop',
        odometer: 14000,
        year: '2022',
        totalCostYtd: 1250.00,
        lastServiceDate: '10 Nov',
        serviceHistory: [
            {
                id: 'r1',
                date: '2023-11-10',
                displayDate: 'Nov 10, 2023',
                type: 'Full Service',
                cost: 550.00,
                description: 'Full servicing including coolant topup and brake pad replacement.',
                tags: ['Full Service', 'Brakes'],
                icon: 'build_circle',
                iconColorClass: 'text-primary'
            }
        ]
    }
];

export const GarageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [vehicles] = useState<InterfaceVehicle[]>(MOCK_VEHICLES);
    const [currentVehicleId, setCurrentVehicleId] = useState<string>(MOCK_VEHICLES[0].id);

    const getCurrentVehicle = () => vehicles.find(v => v.id === currentVehicleId);
    const getVehicleById = (id: string) => vehicles.find(v => v.id === id);

    return (
        <GarageContext.Provider value={{
            vehicles,
            currentVehicleId,
            setCurrentVehicleId,
            getCurrentVehicle,
            getVehicleById
        }}>
            {children}
        </GarageContext.Provider>
    );
};

export const useGarage = () => {
    const context = useContext(GarageContext);
    if (context === undefined) {
        throw new Error('useGarage must be used within a GarageProvider');
    }
    return context;
};
