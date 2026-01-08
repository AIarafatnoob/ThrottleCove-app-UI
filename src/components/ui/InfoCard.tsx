import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useAnimation } from 'framer-motion';
import EmergencyOverlay from './EmergencyOverlay';
import RankDetailsModal from './RankDetailsModal';
import { getRiderRank, TIERS } from '../../utils/rankingSystem';

const InfoCard: React.FC = () => {
    const [isPressing, setIsPressing] = useState(false);
    const [showEmergency, setShowEmergency] = useState(false);
    const [showRankDetails, setShowRankDetails] = useState(false);
    const [showMarquee, setShowMarquee] = useState(true);
    const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
    const [pressPosition, setPressPosition] = useState({ x: 0, y: 0 });

    const currentMileage = 16000;
    const notifications = [
        "Your insurance has expired",
        "KYLO needs brake pads replaced",
        "Pirelli tires recommended for Dagger",
        "Registration documents pending upload"
    ];

    // Cycle through notifications
    React.useEffect(() => {
        if (!showMarquee) return;
        const cycleTimer = setInterval(() => {
            setCurrentNoteIndex((prev) => (prev + 1) % notifications.length);
        }, 3000);
        return () => clearInterval(cycleTimer);
    }, [showMarquee, notifications.length]);

    // Auto-collapse after 5 seconds
    React.useEffect(() => {
        const timer = setTimeout(() => {
            setShowMarquee(false);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);
    const { currentRank, nextRank, progress, kmToNext } = getRiderRank(currentMileage);

    // Timer to distinguish between a tap/scroll and an intentional hold
    const activationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    // Timer for the actual SOS countdown after activation
    const sosTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const controls = useAnimation();
    const cardRef = useRef<HTMLDivElement>(null);

    const handlePointerDown = (e: React.PointerEvent) => {
        if (cardRef.current) {
            const rect = cardRef.current.getBoundingClientRect();
            setPressPosition({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            });
        }

        // Start the activation timer (Anti-fidget delay)
        activationTimerRef.current = setTimeout(() => {
            setIsPressing(true);

            // Start the visual expansion
            controls.start({
                scale: [0, 20],
                opacity: [0.8, 1], // Start visible when active
                transition: { duration: 5, ease: "linear" }
            });

            // Start the completion timer
            sosTimerRef.current = setTimeout(() => {
                setShowEmergency(true);
                resetInteraction();
            }, 5000);

        }, 500); // 500ms delay before we consider it a "hold"
    };

    const resetInteraction = () => {
        setIsPressing(false);
        if (activationTimerRef.current) clearTimeout(activationTimerRef.current);
        if (sosTimerRef.current) clearTimeout(sosTimerRef.current);
        controls.stop();
        controls.set({ scale: 0, opacity: 0 });
    };

    const handlePointerUpOrLeave = () => {
        resetInteraction();
    };

    return (
        <>
            <AnimatePresence mode="wait">
                {showEmergency && <EmergencyOverlay onDismiss={() => setShowEmergency(false)} />}
                {showRankDetails && (
                    <RankDetailsModal
                        onDismiss={() => setShowRankDetails(false)}
                        currentMileage={currentMileage}
                    />
                )}
            </AnimatePresence>

            <div
                ref={cardRef}
                className="mx-0 mt-2 bg-surface-dark rounded-[2.5rem] p-6 shadow-xl relative overflow-hidden flex-shrink-0 z-10 select-none touch-pan-y"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUpOrLeave}
                onPointerLeave={handlePointerUpOrLeave}
                onPointerCancel={handlePointerUpOrLeave}
            >
                {/* Visual Feedback Gradient Overlay */}
                <motion.div
                    animate={controls}
                    initial={{ scale: 0, opacity: 0 }}
                    className="absolute w-24 h-24 rounded-full pointer-events-none"
                    style={{
                        left: pressPosition.x,
                        top: pressPosition.y,
                        x: '-50%',
                        y: '-50%',
                        background: 'radial-gradient(circle, rgba(220, 38, 38, 1) 0%, rgba(220, 38, 38, 0.9) 100%)',
                        zIndex: 0
                    }}
                />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8 h-6 relative z-30">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowMarquee(!showMarquee);
                            }}
                            onPointerDown={(e) => e.stopPropagation()}
                            className="flex items-center justify-center w-6 h-6 shrink-0 active:scale-90 transition-transform"
                        >
                            <span className="material-icons-round text-accent-red text-sm">report_problem</span>
                        </button>

                        <div className="flex-1 h-full overflow-hidden relative">
                            <AnimatePresence mode="wait">
                                {showMarquee && (
                                    <motion.div
                                        key={currentNoteIndex}
                                        initial={{ x: 20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: -20, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                        className="absolute inset-0 flex items-center"
                                    >
                                        <p className="text-[10px] text-gray-400 italic font-medium tracking-wide">
                                            {notifications[currentNoteIndex]}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="mb-8 relative z-20">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Ranking Progress</span>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowRankDetails(true);
                                }}
                                onPointerDown={(e) => e.stopPropagation()}
                                onMouseDown={(e) => e.stopPropagation()}
                                onTouchStart={(e) => e.stopPropagation()}
                                className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border transition-all active:scale-90 relative z-30 pointer-events-auto ${TIERS[currentRank.tier].style}`}
                            >
                                {currentRank.title}
                            </button>
                        </div>
                        <div className="flex flex-col mb-1.5">
                            <div className="text-[11px] text-gray-300">
                                {nextRank ? (
                                    <>
                                        <span className="text-accent-red font-black">{kmToNext.toLocaleString()} km</span> to reach {nextRank.title}
                                    </>
                                ) : (
                                    <span className="text-accent-red font-black text-xs uppercase">Peak Performance Reached</span>
                                )}
                            </div>
                        </div>
                        <div className="h-2 w-full bg-gray-800/50 rounded-full overflow-hidden border border-white/5 p-[1px]">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                className="h-full rounded-full relative"
                                style={{
                                    background: currentRank.tier === 'Asphalt' ? 'var(--accent-red)' :
                                        currentRank.tier === 'Chrome' ? 'linear-gradient(to right, #ddd, #fff)' :
                                            currentRank.tier === 'Carbon' ? 'linear-gradient(to right, #600, #f00)' :
                                                currentRank.tier === 'Titanium' ? 'linear-gradient(to right, #444, #aaa)' :
                                                    currentRank.tier === 'Obsidian' ? 'linear-gradient(to right, #4c1d95, #a855f7)' :
                                                        'linear-gradient(to right, #0891b2, #06b6d4)',
                                    boxShadow: `0 0 10px ${currentRank.tier === 'Asphalt' ? 'rgba(220, 38, 38, 0.4)' : 'rgba(255,255,255,0.2)'}`
                                }}
                            />
                        </div>
                    </div>

                    <div className="bg-surface-dark-2/40 rounded-3xl p-6 text-center mb-8 border border-white/5 shadow-inner">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mb-2 text-white/50">Total Distance</p>
                        <div className="flex items-baseline justify-center gap-2">
                            <h2 className="text-6xl font-black text-white tracking-tighter">{currentMileage.toLocaleString()}</h2>
                            <span className="text-xl font-bold text-gray-400 tracking-tighter">KM</span>
                        </div>
                    </div>
                </div>

                <div
                    className="relative z-20 flex items-center justify-between px-2 mb-8"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                >
                    <Link to="/registration" className="w-12 h-12 rounded-full bg-black/40 flex items-center justify-center text-accent-red border border-red-900/30 active:scale-90 transition-all">
                        <span className="material-icons-round text-2xl">description</span>
                    </Link>
                    <Link to="/license" className="bg-primary hover:shadow-[0_0_25px_rgba(0,214,86,0.5)] text-black font-black py-3.5 px-12 rounded-full shadow-glow transition-all active:scale-95 uppercase tracking-widest text-sm flex items-center justify-center">
                        License
                    </Link>
                    <Link to="/tax-token" className="w-12 h-12 rounded-full bg-black/40 flex items-center justify-center text-accent-yellow border border-yellow-900/30 active:scale-90 transition-all">
                        <span className="material-icons-round text-2xl">assignment</span>
                    </Link>
                </div>

                <div className="relative z-10 text-center pointer-events-none opacity-60">
                    <p className="text-[10px] uppercase tracking-[0.25em] font-black">
                        {isPressing ? (
                            <span className="text-white">KEEP HOLDING FOR SOS...</span>
                        ) : (
                            <>
                                <span className="text-white italic font-medium">Long press to activate </span>
                                <span className="text-accent-red font-black">SOS</span>
                            </>
                        )}
                    </p>
                </div>

                <motion.div
                    animate={{ opacity: isPressing ? 0.3 : 0 }}
                    className="absolute inset-0 bg-red-900 pointer-events-none z-0"
                />
            </div>
        </>
    );
};

export default InfoCard;
