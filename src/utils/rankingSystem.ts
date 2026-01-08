export type TierType = 'Asphalt' | 'Chrome' | 'Carbon' | 'Titanium' | 'Obsidian' | 'Aether';

export interface Rank {
    title: string;
    minMileage: number;
    maxMileage: number | null;
    statusUpdate: string;
    tier: TierType;
}

export const TIERS: Record<TierType, { description: string; style: string }> = {
    Asphalt: {
        description: 'The Foundation',
        style: 'bg-[#2a2a2a] text-gray-300 border-gray-600',
    },
    Chrome: {
        description: 'The Visibility',
        style: 'bg-gradient-to-br from-gray-300 via-white to-gray-400 text-gray-900 border-white',
    },
    Carbon: {
        description: 'The Performance',
        style: 'bg-[#1a1a1a] text-accent-red border-red-900/30 font-bold',
    },
    Titanium: {
        description: 'The Resilience',
        style: 'bg-[#4a4a4e] text-gray-100 border-gray-400',
    },
    Obsidian: {
        description: 'The Shadow',
        style: 'bg-gradient-to-br from-[#1a0b2e] to-black text-purple-400 border-purple-900/50',
    },
    Aether: {
        description: 'The Transcendence',
        style: 'bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 text-white border-white/50 shadow-[0_0_15px_rgba(255,255,255,0.3)]',
    },
};

export const RANKS: Rank[] = [
    { title: 'Rookie Rider', minMileage: 0, maxMileage: 999, statusUpdate: 'System Initialized. Grip the bars. Respect the tarmac.', tier: 'Asphalt' },
    { title: 'Street Explorer', minMileage: 1000, maxMileage: 2999, statusUpdate: 'First service complete. You are mapping the local grid.', tier: 'Asphalt' },
    { title: 'City Cruiser', minMileage: 3000, maxMileage: 4999, statusUpdate: "Traffic flows around you. You've stopped stalling.", tier: 'Asphalt' },
    { title: 'Urban Navigator', minMileage: 5000, maxMileage: 7999, statusUpdate: 'You know every pothole in the city sector.', tier: 'Asphalt' },
    { title: 'Highway Warrior', minMileage: 8000, maxMileage: 12999, statusUpdate: 'City limits breached. Your engine finally breathes open air.', tier: 'Chrome' },
    { title: 'Road Captain', minMileage: 13000, maxMileage: 19999, statusUpdate: 'You command the lane. Rookie riders follow your line.', tier: 'Chrome' },
    { title: 'Distance Ace', minMileage: 20000, maxMileage: 29999, statusUpdate: '20k Milestone. You are no longer a casual user.', tier: 'Chrome' },
    { title: 'Route Master', minMileage: 30000, maxMileage: 39999, statusUpdate: 'No GPS needed. The map is in your head.', tier: 'Chrome' },
    { title: 'Iron Horse', minMileage: 40000, maxMileage: 54999, statusUpdate: 'Flesh and steel have merged. A true endurance machine.', tier: 'Carbon' },
    { title: 'Speed Demon', minMileage: 55000, maxMileage: 69999, statusUpdate: 'Your reflexes are sharper than your brakes.', tier: 'Carbon' },
    { title: 'Trail Blazer', minMileage: 70000, maxMileage: 89999, statusUpdate: "You don't follow paths; you carve them.", tier: 'Carbon' },
    { title: 'Wind Rider', minMileage: 90000, maxMileage: 109999, statusUpdate: 'THE 1 LAKH CLUB. Aerodynamic efficiency maximized.', tier: 'Carbon' },
    { title: 'Road Legend', minMileage: 110000, maxMileage: 134999, statusUpdate: 'New riders look at your odometer in disbelief.', tier: 'Titanium' },
    { title: 'Horizon Chaser', minMileage: 135000, maxMileage: 159999, statusUpdate: 'The destination is irrelevant. Only the ride exists.', tier: 'Titanium' },
    { title: 'Storm Rider', minMileage: 160000, maxMileage: 189999, statusUpdate: 'Weather is just texture. You ride through chaos calmly.', tier: 'Titanium' },
    { title: 'Midnight Phantom', minMileage: 190000, maxMileage: 219999, statusUpdate: 'You move unseen. Silent, smooth, and dangerous.', tier: 'Obsidian' },
    { title: 'Apex Predator', minMileage: 220000, maxMileage: 249999, statusUpdate: 'Top of the food chain. Nothing on the road surprises you.', tier: 'Obsidian' },
    { title: 'Road Immortal', minMileage: 250000, maxMileage: 279999, statusUpdate: 'Myths are written about this bike. The engine is legendary.', tier: 'Obsidian' },
    { title: 'Eternal Nomad', minMileage: 280000, maxMileage: 299999, statusUpdate: 'Home is where the kickstand is down. You are everywhere.', tier: 'Aether' },
    { title: 'Apex Nomad', minMileage: 300000, maxMileage: null, statusUpdate: 'SYSTEM LIMIT REACHED. You have beaten the game.', tier: 'Aether' },
];

export function getRiderRank(mileage: number) {
    const currentRankIndex = RANKS.findIndex(rank => {
        if (rank.maxMileage === null) return mileage >= rank.minMileage;
        return mileage >= rank.minMileage && mileage <= rank.maxMileage;
    });

    const currentRank = RANKS[currentRankIndex] || RANKS[0];
    const nextRank = RANKS[currentRankIndex + 1] || null;

    let progress = 0;
    let kmToNext = 0;

    if (nextRank) {
        const range = nextRank.minMileage - currentRank.minMileage;
        const currentProgress = mileage - currentRank.minMileage;
        progress = Math.min(Math.max((currentProgress / range) * 100, 0), 100);
        kmToNext = nextRank.minMileage - mileage;
    } else {
        progress = 100;
        kmToNext = 0;
    }

    return {
        currentRank,
        nextRank,
        progress,
        kmToNext,
    };
}
