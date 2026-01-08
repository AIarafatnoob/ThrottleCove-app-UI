import React from 'react';
import { createPortal } from 'react-dom';
import { motion, useDragControls, useMotionValue, animate } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { RANKS, TIERS, getRiderRank } from '../../utils/rankingSystem';
import type { TierType } from '../../utils/rankingSystem';

interface RankDetailsModalProps {
    onDismiss: () => void;
    currentMileage: number;
}

const RankDetailsModal: React.FC<RankDetailsModalProps> = ({ onDismiss, currentMileage }) => {
    const overlayRoot = document.getElementById('app-frame');
    const dragControls = useDragControls();
    const y = useMotionValue(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleDragEnd = (_: any, info: any) => {
        const threshold = 100;
        const velocityThreshold = 100;

        if (info.offset.y > threshold || info.velocity.y > velocityThreshold) {
            onDismiss();
        } else {
            animate(y, 0);
        }
    };

    useEffect(() => {
        const element = scrollContainerRef.current;
        if (!element) return;

        let startY = 0;
        let isDragging = false;
        let canDrag = false;

        const isAnyAncestorScrolled = (target: EventTarget | null): boolean => {
            let current = target as HTMLElement | null;
            while (current && current !== element && element.contains(current)) {
                if (current.scrollTop > 0) return true;
                current = current.parentElement;
            }
            return element.scrollTop > 0;
        };

        const handleTouchStart = (e: TouchEvent) => {
            if (!isAnyAncestorScrolled(e.target)) {
                canDrag = true;
                startY = e.touches[0].clientY;
            } else {
                canDrag = false;
            }
            isDragging = false;
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (!canDrag) return;
            const currentY = e.touches[0].clientY;
            const deltaY = currentY - startY;

            if (!isDragging && deltaY > 5) {
                isDragging = true;
            }

            if (isDragging && deltaY > 0) {
                if (e.cancelable) e.preventDefault();
                y.set(deltaY / 2);
            }
        };

        const handleTouchEnd = () => {
            if (isDragging) {
                if (y.get() > 100) {
                    onDismiss();
                } else {
                    animate(y, 0, { type: "spring", stiffness: 300, damping: 30 });
                }
            }
            canDrag = false;
            isDragging = false;
        };

        element.addEventListener('touchstart', handleTouchStart, { passive: true });
        element.addEventListener('touchmove', handleTouchMove, { passive: false });
        element.addEventListener('touchend', handleTouchEnd);

        return () => {
            element.removeEventListener('touchstart', handleTouchStart);
            element.removeEventListener('touchmove', handleTouchMove);
            element.removeEventListener('touchend', handleTouchEnd);
        };
    }, [onDismiss, y]);

    const { nextRank: globalNextRank } = getRiderRank(currentMileage);

    const getTierColor = (tier: TierType) => {
        switch (tier) {
            case 'Asphalt': return '#666';
            case 'Chrome': return '#fff';
            case 'Carbon': return '#ff3b30';
            case 'Titanium': return '#aaa';
            case 'Obsidian': return '#a855f7';
            case 'Aether': return '#06b6d4';
            default: return '#fff';
        }
    };

    const content = (
        <div className="absolute inset-0 z-[100] flex flex-col pointer-events-none">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onDismiss}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
            />

            {/* Slide-up Sheet */}
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                drag="y"
                dragListener={false}
                dragControls={dragControls}
                dragConstraints={{ top: 0 }}
                dragElastic={0.1}
                onDragEnd={handleDragEnd}
                className="absolute inset-x-0 bottom-0 bg-surface-dark rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col pointer-events-auto"
                style={{
                    top: '134px',
                    y
                }}
            >
                {/* Drag Handle & Close */}
                <div className="w-full flex flex-col items-center pt-5 pb-2 relative flex-shrink-0">
                    <div
                        onPointerDown={(e) => dragControls.start(e)}
                        className="w-12 h-1.5 rounded-full bg-gray-600/50 mb-4 cursor-grab active:cursor-grabbing touch-none"
                    ></div>
                    <div className="absolute left-6 top-8">
                        <button
                            onClick={onDismiss}
                            className="text-gray-500 hover:text-white transition-colors"
                        >
                            <span className="material-icons-round text-4xl">expand_more</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-black tracking-widest text-gray-400 uppercase">
                        <span className="material-icons-round text-base text-accent-red">military_tech</span>
                        <span>Rider Progression</span>
                    </div>
                </div>

                {/* Header Info */}
                <div className="px-6 py-4 border-b border-white/5 bg-black/20 flex justify-between items-end">
                    <div>
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em] mb-1">Current Standing</p>
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">
                            {currentMileage.toLocaleString()}<span className="text-sm ml-1 text-gray-500">KM</span>
                        </h2>
                    </div>
                    <div className="text-right">
                        <p className="text-[11px] text-primary font-black uppercase tracking-wider">
                            Verified Rider
                        </p>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div
                    ref={scrollContainerRef}
                    className="flex-1 overflow-y-auto p-6 pb-32 no-scrollbar touch-pan-y"
                >
                    <div className="space-y-4">
                        {RANKS.map((rank, index) => {
                            const isUnlocked = currentMileage >= rank.minMileage;
                            const isCurrent = isUnlocked && (rank.maxMileage === null || currentMileage <= rank.maxMileage);
                            const tierInfo = TIERS[rank.tier];
                            const tierColor = getTierColor(rank.tier);

                            // Calculate progress for current rank bar
                            let rankProgress = 0;
                            const isFullyAchieved = isUnlocked && !isCurrent;

                            if (isCurrent && rank.maxMileage) {
                                rankProgress = ((currentMileage - rank.minMileage) / (rank.maxMileage - rank.minMileage)) * 100;
                            } else if (isUnlocked) {
                                rankProgress = 100;
                            }

                            return (
                                <motion.div
                                    key={rank.title}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.03 }}
                                    className={`relative rounded-3xl overflow-hidden border transition-all duration-500 ${isCurrent ? 'border-primary ring-1 ring-primary/20 bg-primary/5' : 'border-white/5'
                                        } ${isUnlocked ? tierInfo.style : 'bg-[#0a0a0a] text-gray-700 border-white/5 opacity-40'} ${isFullyAchieved ? 'shadow-[0_0_15px_rgba(255,255,255,0.05)]' : ''
                                        }`}
                                >
                                    {/* Achieved Card Sheen */}
                                    {isFullyAchieved && (
                                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
                                    )}
                                    {/* Locked Overlay */}
                                    {!isUnlocked && (
                                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] z-10 flex items-center justify-end pr-6">
                                            <div className="flex flex-col items-end">
                                                <span className="material-icons-round text-lg text-gray-800">lock</span>
                                                <span className="text-[9px] font-black uppercase tracking-widest mt-1">Locked</span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="p-5 relative z-0">
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className={`text-xl font-black uppercase tracking-tight ${isUnlocked ? '' : 'text-gray-800'}`}>
                                                {rank.title}
                                            </h3>
                                            <p className={`text-lg font-black tracking-tighter ${isUnlocked ? '' : 'text-gray-800'}`}>
                                                {rank.maxMileage ? rank.maxMileage.toLocaleString() : rank.minMileage.toLocaleString()}
                                                <span className="text-[10px] ml-0.5">KM</span>
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[9px] uppercase font-black tracking-widest opacity-50">
                                                    {rank.tier} Tier
                                                </span>
                                                {isCurrent && (
                                                    <span className="bg-white text-black text-[8px] px-2 py-0.5 rounded-full font-black uppercase">Active</span>
                                                )}
                                            </div>

                                            {isFullyAchieved && (
                                                <div className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full border border-yellow-500/20">
                                                    <span className="text-[9px] font-black uppercase tracking-widest">Achieved</span>
                                                    <span className="material-icons-round text-base">verified</span>
                                                </div>
                                            )}
                                        </div>

                                        {isUnlocked && (
                                            <p className="text-[11px] mt-3 font-bold leading-relaxed italic opacity-80 max-w-[90%]">
                                                "{rank.statusUpdate}"
                                            </p>
                                        )}
                                    </div>

                                    {/* Improved Progress Bar Section */}
                                    <div className="px-5 pb-5">
                                        {isFullyAchieved ? (
                                            <div className="h-0.5 w-full bg-yellow-500/20 rounded-full" />
                                        ) : (
                                            <div className="flex justify-between items-end mb-2">
                                                <div className="h-2.5 flex-1 bg-black/30 rounded-full overflow-hidden relative border border-white/5">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${rankProgress}%` }}
                                                        className="h-full relative rounded-full"
                                                        style={{
                                                            backgroundColor: tierColor,
                                                            boxShadow: isCurrent ? `0 0 15px ${tierColor}66` : 'none'
                                                        }}
                                                    >
                                                        {/* Animated Shimmer for current rank */}
                                                        {isCurrent && (
                                                            <motion.div
                                                                animate={{ x: ["-100%", "100%"] }}
                                                                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2"
                                                            />
                                                        )}
                                                    </motion.div>
                                                </div>
                                                {isCurrent && (
                                                    <span className="text-[10px] font-black ml-3 tabular-nums" style={{ color: tierColor }}>
                                                        {Math.round(rankProgress)}%
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Stats Static Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-surface-dark/80 backdrop-blur-xl border-t border-white/5 flex items-center justify-between z-20">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center border border-white/10">
                            <span className="material-icons-round text-primary">route</span>
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Next Milestone</p>
                            <p className="text-sm font-black text-white italic">
                                {globalNextRank ? globalNextRank.title : 'Limit Reached!'} 🏁
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onDismiss}
                        className="bg-primary text-black font-black py-3 px-8 rounded-2xl uppercase tracking-widest text-xs active:scale-95 transition-all shadow-glow shadow-primary/20"
                    >
                        Ride On
                    </button>
                </div>
            </motion.div>
        </div>
    );

    if (!overlayRoot) return content;
    return createPortal(content, overlayRoot);
};

export default RankDetailsModal;
