import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation, useMotionValue, LayoutGroup, useDragControls } from 'framer-motion';
import InfoCard from '../components/ui/InfoCard';

const DashboardContent: React.FC = () => {
    const [expandedBike, setExpandedBike] = useState<string | null>(null);
    const [updatingKm, setUpdatingKm] = useState<string | null>(null);
    const [kmInput, setKmInput] = useState('');
    const [isGarageExpanded, setIsGarageExpanded] = useState(false);
    const [snapPoint, setSnapPoint] = useState(-514); // Default fallback
    const sheetControls = useAnimation();
    const dragControls = useDragControls();
    const y = useMotionValue(0);

    const infoRef = React.useRef<HTMLDivElement>(null);
    const garageRef = React.useRef<HTMLDivElement>(null);
    const garageScrollRef = React.useRef<HTMLDivElement>(null);

    // Custom touch handling for the garage content area
    React.useEffect(() => {
        const scrollElement = garageScrollRef.current;
        const containerElement = garageRef.current;

        // Use the scrollable content when expanded, otherwise the container itself
        const element = isGarageExpanded ? scrollElement : containerElement;

        if (!element) return;

        let startY = 0;
        let startX = 0;
        let isDragging = false;
        let isHorizontalSwipe = false;
        let canDrag = false;

        const handleTouchStart = (e: TouchEvent) => {
            // If expanded, only drag if at top of scroll. If peeked, always allow drag start attempt.
            const isAtTop = isGarageExpanded ? (scrollElement?.scrollTop || 0) <= 0 : true;

            if (isAtTop) {
                canDrag = true;
                startY = e.touches[0].clientY;
                startX = e.touches[0].clientX;
            } else {
                canDrag = false;
            }
            isDragging = false;
            isHorizontalSwipe = false;
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (!canDrag || isHorizontalSwipe) return;

            const currentY = e.touches[0].clientY;
            const currentX = e.touches[0].clientX;
            const deltaY = currentY - startY;
            const deltaX = currentX - startX;

            if (!isDragging) {
                // If moving UP, let native scroll handle it
                if (deltaY < 0) return;

                // Check for horizontal dominance (crucial for thumbnails)
                if (Math.abs(deltaX) > Math.abs(deltaY)) {
                    isHorizontalSwipe = true;
                    return;
                }

                // Check for vertical dominance (pulling down)
                if (deltaY > 5 && deltaY > Math.abs(deltaX)) {
                    isDragging = true;
                    dragControls.start(e as unknown as React.PointerEvent);
                }
            }
        };

        element.addEventListener('touchstart', handleTouchStart, { passive: true });
        element.addEventListener('touchmove', handleTouchMove, { passive: false });

        return () => {
            element.removeEventListener('touchstart', handleTouchStart);
            element.removeEventListener('touchmove', handleTouchMove);
        };
    }, [isGarageExpanded, dragControls, expandedBike]);

    const springConfig = { stiffness: 260, damping: 32 };

    const contentVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.15,
                staggerChildren: 0.05,
                duration: 0.4
            }
        }
    };

    React.useLayoutEffect(() => {
        if (infoRef.current && garageRef.current) {
            const infoTop = infoRef.current.offsetTop;
            const garageTop = garageRef.current.offsetTop;
            // We want to move UP, so the delta is negative
            // Ensure we handle margins correctly by measuring actual positions
            setSnapPoint(-(garageTop - infoTop));
        }
    }, []);

    // Track vertical position to update expansion state during drag
    React.useEffect(() => {
        return y.on("change", (latest) => {
            if (latest < snapPoint / 2) {
                if (!isGarageExpanded) setIsGarageExpanded(true);
            } else {
                if (isGarageExpanded) setIsGarageExpanded(false);
            }
        });
    }, [snapPoint, isGarageExpanded, y]);

    const toggleExpand = (id: string) => {
        if (expandedBike === id) {
            setExpandedBike(null);
        } else {
            setExpandedBike(id);
            // Sync sheet expansion if it's not already
            if (!isGarageExpanded) {
                sheetControls.start({ y: snapPoint });
                setIsGarageExpanded(true);
            }
        }
    };

    const handleDragEnd = (_: any, info: any) => {
        const threshold = 100;
        const velocityThreshold = 200;
        const nonBouncyTransition = { type: "spring" as const, damping: 50, stiffness: 300, bounce: 0 };

        // If swiped up fast or dragged far enough up
        if (info.velocity.y < -velocityThreshold || info.offset.y < -threshold) {
            sheetControls.start({ y: snapPoint, transition: nonBouncyTransition });
            setIsGarageExpanded(true);
        }
        // If swiped down fast or dragged far enough down
        else if (info.velocity.y > velocityThreshold || info.offset.y > threshold) {
            sheetControls.start({ y: 0, transition: nonBouncyTransition });
            setIsGarageExpanded(false);
            setExpandedBike(null); // Reset when entire sheet closes
        }
        // Otherwise snap back to whichever position it's closer to
        else {
            if (info.offset.y < snapPoint / 2) {
                sheetControls.start({ y: snapPoint, transition: nonBouncyTransition });
                setIsGarageExpanded(true);
            } else {
                sheetControls.start({ y: 0, transition: nonBouncyTransition });
                setIsGarageExpanded(false);
                setExpandedBike(null); // Reset when entire sheet closes
            }
        }
    };
    const bikes = [
        {
            id: 'kylo',
            name: 'KYLO',
            model: 'Honda Hornet 160r',
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuANLniUd5e7cZ_kOZDtylgv3XfIeyFTL-LVvqcKTqMg54OKTAeIp3NJsr3nkDOMMawccTDgAuJmhThJBKmiYEwkAYjbUAfB7u86jSsFCeDUwiNa9fBlHytMd2SUFozIL7KNJKltpwShuqm2rCegEv9ohsZiD89V0aEk63gC9cr6tfHE6VncE4E11qQ0lJHSG81rpn4iid0nBendJhwJeCj5xJrJfueUCQ-SR56KPSBweKq85fgFnpivLsjFGi-F387q0pDAx7sOnQ",
            needsMaintenance: true
        },
        {
            id: 'dagger',
            name: 'Dagger',
            model: 'Suzuki V-Storm',
            image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=2070&auto=format&fit=crop"
        }
    ];

    return (
        <>
            {/* --- SECTION 2: INFORMATION --- */}
            <div ref={infoRef}>
                <InfoCard />
            </div>

            {/* --- SECTION 3: NAVIGATION --- */}
            <div className="flex gap-2 mt-[10px] w-full z-10 px-4">
                <motion.div whileTap={{ scale: 0.92 }} className="flex-1">
                    <Link to="/service" className="w-full bg-white text-black text-[10px] font-black py-4 px-1 rounded-full whitespace-nowrap shadow-md transition-all tracking-wider text-center flex items-center justify-center hover:bg-gray-100">
                        SERVICE LOG
                    </Link>
                </motion.div>
                <motion.div whileTap={{ scale: 0.92 }} className="flex-1">
                    <Link to="/vault" className="w-full bg-white text-black text-[10px] font-black py-4 px-1 rounded-full whitespace-nowrap shadow-md transition-all tracking-wider text-center flex items-center justify-center hover:bg-gray-100">
                        DOCUMENT VAULT
                    </Link>
                </motion.div>
                <motion.div whileTap={{ scale: 0.92 }} className="flex-1">
                    <Link to="/store" className="w-full bg-white text-black text-[10px] font-black py-4 px-1 rounded-full whitespace-nowrap shadow-md transition-all tracking-wider text-center flex items-center justify-center hover:bg-gray-100">
                        ORDER PARTS
                    </Link>
                </motion.div>
            </div>

            {/* --- SECTION 4: GARAGE (DRAGGABLE BOTTOM SHEET) --- */}
            <motion.div
                ref={garageRef}
                initial={{ y: 0 }}
                animate={sheetControls}
                style={{ y }}
                drag="y"
                dragListener={false}
                dragControls={dragControls}
                dragConstraints={{ top: snapPoint, bottom: 0 }}
                dragElastic={0}
                onDragEnd={handleDragEnd}
                whileDrag={{ cursor: "grabbing" }}
                className="relative w-full h-[718px] bg-surface-dark rounded-t-[2.5rem] shadow-[0_-30px_60px_rgba(0,0,0,0.5)] border-t border-white/10 flex flex-col mt-[10px] z-20 flex-shrink-0"
            >


                {/* Drag Handle & Section Divider */}
                <div
                    className="w-full pt-5 pb-3 flex flex-col items-center justify-center cursor-grab active:cursor-grabbing px-4 touch-none"
                    onPointerDown={(e) => dragControls.start(e)}
                >
                    <div className="w-12 h-1.5 bg-gray-600/50 rounded-full mb-4"></div>
                    <div className="flex items-center justify-center">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500">Your Garage</h3>
                    </div>
                </div>


                {/* Scrollable Garage Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    <LayoutGroup id="garage-morph">
                        {!isGarageExpanded ? (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-row gap-3 px-6 pt-2 overflow-x-auto no-scrollbar items-center"
                            >
                                {bikes.map(bike => (
                                    <motion.div
                                        key={bike.id}
                                        layoutId={`${bike.id}-card`}
                                        onClick={() => {
                                            setExpandedBike(bike.id as 'kylo' | 'dagger' | null);
                                            sheetControls.start({ y: snapPoint });
                                            setIsGarageExpanded(true);
                                        }}
                                        className="w-20 h-20 rounded-[1.4rem] bg-[#121212] border border-white/10 overflow-hidden relative cursor-pointer active:scale-95 transition-transform shrink-0"
                                    >
                                        {(bike as any).needsMaintenance && (
                                            <motion.div
                                                animate={{
                                                    opacity: [0.4, 1, 0.4],
                                                    scaleX: [0.95, 1.05, 0.95],
                                                    boxShadow: [
                                                        "0 0 4px rgba(239, 68, 68, 0.2)",
                                                        "0 0 12px rgba(239, 68, 68, 0.6)",
                                                        "0 0 4px rgba(239, 68, 68, 0.2)"
                                                    ]
                                                }}
                                                transition={{
                                                    duration: 2.5,
                                                    repeat: Infinity,
                                                    ease: "easeInOut"
                                                }}
                                                className="absolute top-2 inset-x-0 mx-auto w-[60%] h-[2px] bg-red-500 rounded-full z-20"
                                            />
                                        )}
                                        <motion.div layoutId={`${bike.id}-image-container`} className="w-full h-full">
                                            <img src={bike.image} alt={bike.name} className="w-full h-full object-cover" />
                                        </motion.div>
                                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                        <div className="absolute bottom-2 left-0 right-0 text-center">
                                            <motion.p
                                                layoutId={`${bike.id}-name`}
                                                className="text-[8px] font-black text-white uppercase tracking-widest leading-none text-center"
                                            >
                                                {bike.name}
                                            </motion.p>
                                        </div>
                                    </motion.div>
                                ))}
                                <Link to="/add-motorcycle" className="w-20 h-20 rounded-[1.4rem] bg-white/5 border border-dashed border-white/20 shrink-0 flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-all hover:bg-white/10 group">
                                    <span className="material-icons-round text-white/40 group-hover:text-primary transition-colors text-2xl">add</span>
                                    <p className="text-[7px] font-black text-white/40 uppercase tracking-widest mt-0.5 group-hover:text-primary transition-colors">Add</p>
                                </Link>
                            </motion.div>
                        ) : (
                            <div
                                ref={garageScrollRef}
                                className="flex-1 overflow-y-auto no-scrollbar pb-40 px-4 rounded-t-[2.5rem]"
                            >
                                {/* Kylo Card */}
                                {expandedBike === 'kylo' ? (
                                    <motion.div
                                        key="kylo-expanded-card"
                                        layoutId="kylo-card"
                                        transition={springConfig}
                                        className="bg-[#121212] rounded-[2.5rem] p-0 shadow-2xl border border-white/5 overflow-hidden"
                                    >
                                        {/* Hero Image Section */}
                                        <motion.div layoutId="kylo-image-container" className="relative aspect-[4/3] w-full">
                                            <img alt="Honda Hornet" className="w-full h-full object-cover" src={bikes[0].image} />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>

                                            <div className="absolute top-6 left-6">
                                                <motion.h4
                                                    layoutId="kylo-name"
                                                    className="text-3xl font-black text-white leading-tight tracking-tighter"
                                                >
                                                    KYLO
                                                </motion.h4>
                                                <motion.p
                                                    layoutId="kylo-model"
                                                    className="text-xs text-white/60 font-medium uppercase tracking-widest"
                                                >
                                                    Honda Hornet 160r
                                                </motion.p>
                                            </div>

                                            <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/60">
                                                <span className="material-icons-round">more_vert</span>
                                            </button>

                                            {/* Stats Overlay */}
                                            <motion.div
                                                layoutId="kylo-odom-stat"
                                                className="absolute bottom-6 left-0 right-0 flex justify-between px-8 text-center"
                                            >
                                                <div>
                                                    <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Services</p>
                                                    <p className="text-xl font-black text-white">4</p>
                                                </div>
                                                <div className="w-px h-8 bg-white/10 self-center"></div>
                                                <div>
                                                    <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Odometer</p>
                                                    <p className="text-xl font-black text-white">4,000 KM</p>
                                                </div>
                                                <div className="w-px h-8 bg-white/10 self-center"></div>
                                                <div>
                                                    <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Last Service</p>
                                                    <p className="text-xl font-black text-white">20 days</p>
                                                </div>
                                            </motion.div>
                                        </motion.div>

                                        <motion.div
                                            key="kylo-expanded-content"
                                            variants={contentVariants}
                                            initial="hidden"
                                            animate="visible"
                                            className="px-6 pt-8 pb-2"
                                        >
                                            {/* Docs Button */}
                                            <div className="flex justify-between items-center mb-8">
                                                <h5 className="text-xs font-bold text-gray-500">Service Log</h5>
                                                <button className="bg-white/10 hover:bg-white/20 text-white/80 text-[10px] font-black py-2 px-4 rounded-full border border-white/10 uppercase tracking-widest transition-all">
                                                    Vehicle Docs
                                                </button>
                                            </div>

                                            {/* Activity Log */}
                                            <div className="space-y-8 relative ml-2">
                                                <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-white/5"></div>

                                                <div className="relative flex gap-4 pl-8">
                                                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center z-10 border border-red-500/20">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <h6 className="text-[13px] font-black text-white">Brake Pads</h6>
                                                            <span className="text-[10px] text-gray-600 font-bold">From BDT 600</span>
                                                        </div>
                                                        <p className="text-[11px] text-white/80 font-bold">Recommendation: <span className="text-red-500">Critical</span></p>
                                                        <p className="text-[10px] text-gray-500 mt-1">Last changed 300 days ago</p>
                                                    </div>
                                                </div>

                                                <div className="relative flex gap-4 pl-8">
                                                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-blue-500/20 flex items-center justify-center z-10 border border-blue-500/20">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <h6 className="text-[13px] font-black text-white">Odometer Update</h6>
                                                            <span className="text-[10px] text-gray-600 font-bold">Today</span>
                                                        </div>
                                                        <p className="text-[11px] text-white/60 font-bold tracking-tight">Current reading: 4,000 KM</p>
                                                    </div>
                                                </div>

                                                <div className="relative flex gap-4 pl-8">
                                                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center z-10 border border-green-500/20">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <h6 className="text-[13px] font-black text-white">Engine Oil Change</h6>
                                                            <div className="text-right">
                                                                <p className="text-[10px] text-red-500 font-black">BDT 1,500</p>
                                                                <p className="text-[8px] text-gray-600 font-bold uppercase">12-Dec-2025</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-[11px] text-white/60 font-bold italic">Original Motul dhalsi mama! Gari urtase!</p>
                                                    </div>
                                                </div>

                                                <div className="relative flex gap-4 pl-8">
                                                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center z-10 border border-green-500/20">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <h6 className="text-[13px] font-black text-white">Tire Change</h6>
                                                            <div className="text-right">
                                                                <p className="text-[10px] text-red-500 font-black">BDT 15,000</p>
                                                                <p className="text-[8px] text-gray-600 font-bold uppercase">05-Feb-2025</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-[11px] text-white/60 font-bold">New Perellies</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Bottom Actions */}
                                            <div className="flex gap-3 mt-8 mb-4 h-[52px]">
                                                {updatingKm !== 'kylo' && (
                                                    <motion.div layout className="flex-1">
                                                        <Link to="/service-entry" className="w-full h-full bg-primary hover:bg-primary-dark text-black font-black rounded-full text-[10px] uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center">
                                                            Service
                                                        </Link>
                                                    </motion.div>
                                                )}
                                                <motion.div
                                                    layout
                                                    className={`${updatingKm === 'kylo' ? 'w-full' : 'flex-1'} relative h-full`}
                                                >
                                                    {updatingKm === 'kylo' ? (
                                                        <motion.div
                                                            initial={{ opacity: 0, scale: 0.95 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            className="w-full h-full bg-white rounded-full flex items-center px-4 gap-2 border-2 border-primary shadow-lg shadow-primary/20"
                                                        >
                                                            <span className="material-icons-round text-black/20 text-sm">speed</span>
                                                            <input
                                                                autoFocus
                                                                type="number"
                                                                placeholder="NEW ODOMETER"
                                                                className="flex-1 bg-transparent text-black font-black text-[10px] outline-none placeholder:text-black/30 uppercase tracking-wider"
                                                                value={kmInput}
                                                                onChange={(e) => setKmInput(e.target.value)}
                                                            />
                                                            <button className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/60 hover:bg-black/10 transition-colors group">
                                                                <span className="material-icons-round text-lg group-active:scale-90 transition-transform">qr_code_scanner</span>
                                                            </button>
                                                            <div className="w-px h-4 bg-black/10 mx-0.5"></div>
                                                            <button
                                                                onClick={() => {
                                                                    setUpdatingKm(null);
                                                                    setKmInput('');
                                                                }}
                                                                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black shadow-md active:scale-90 transition-all"
                                                            >
                                                                <span className="material-icons-round text-xl">done</span>
                                                            </button>
                                                        </motion.div>
                                                    ) : (
                                                        <button
                                                            onClick={() => {
                                                                setUpdatingKm('kylo');
                                                                setKmInput('4,000'); // Example default
                                                            }}
                                                            className="w-full h-full bg-white text-black font-black rounded-full text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95"
                                                        >
                                                            Update KM
                                                        </button>
                                                    )}
                                                </motion.div>
                                            </div>

                                            {/* Sell Button */}
                                            <div className="mb-2 text-center scale-[0.7] origin-center">
                                                <button className="w-full bg-gradient-to-r from-[#FF3B30] to-[#FF453A] text-white font-black py-5 rounded-[1.5rem] text-sm uppercase tracking-widest shadow-lg shadow-red-500/20 active:scale-95 transition-all">
                                                    Sell KYLO
                                                </button>
                                                <div className="mt-3 flex items-center justify-center gap-2">
                                                    <span className="material-icons-round text-xs text-orange-600">report_problem</span>
                                                    <p className="text-[10px] text-orange-600 font-bold">Not enough history for Certification</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => toggleExpand('kylo')}
                                                className="w-full py-2 flex justify-center text-gray-700 hover:text-gray-500 transition-colors"
                                            >
                                                <span className="material-icons-round">expand_less</span>
                                            </button>
                                        </motion.div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="kylo-summary-card"
                                        layoutId="kylo-card"
                                        transition={springConfig}
                                        className="bg-[#121212] rounded-[2.5rem] p-6 shadow-xl border border-white/5"
                                    >
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="flex gap-4">
                                                <motion.div layoutId="kylo-image-container" className="w-14 h-14 rounded-2xl overflow-hidden border border-white/10 flex-shrink-0">
                                                    <img alt="Honda Hornet" className="w-full h-full object-cover" src={bikes[0].image} />
                                                </motion.div>
                                                <div>
                                                    <motion.h4
                                                        layoutId="kylo-name"
                                                        className="text-xl font-black text-white leading-tight tracking-tight"
                                                    >
                                                        KYLO
                                                    </motion.h4>
                                                    <motion.p
                                                        layoutId="kylo-model"
                                                        className="text-[10px] text-gray-500 font-bold uppercase tracking-wider"
                                                    >
                                                        Honda Hornet 160r
                                                    </motion.p>
                                                </div>
                                            </div>
                                            <button className="text-gray-500">
                                                <span className="material-icons-round text-xl">more_vert</span>
                                            </button>
                                        </div>
                                        <motion.div
                                            layoutId="kylo-odom-stat"
                                            className="bg-white/5 rounded-3xl py-4 px-4 text-center mb-6 border border-white/5"
                                        >
                                            <p className="text-[8px] uppercase text-gray-500 font-black tracking-widest mb-1">Odometer</p>
                                            <p className="text-2xl font-black text-white">4,000 <span className="text-sm text-gray-500 font-bold ml-1">KM</span></p>
                                        </motion.div>
                                        <div className="flex gap-3 mb-2 h-[52px]">
                                            {updatingKm !== 'kylo-summary' && (
                                                <motion.div layout className="flex-1">
                                                    <Link to="/service-entry" className="w-full h-full bg-primary hover:bg-primary-dark text-black font-black rounded-full text-[10px] uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center">
                                                        Service
                                                    </Link>
                                                </motion.div>
                                            )}
                                            <motion.div
                                                layout
                                                className={`${updatingKm === 'kylo-summary' ? 'w-full' : 'flex-1'} relative h-full`}
                                            >
                                                {updatingKm === 'kylo-summary' ? (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.95 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        className="w-full h-full bg-white rounded-full flex items-center px-4 gap-2 border-2 border-primary shadow-lg shadow-primary/20"
                                                    >
                                                        <span className="material-icons-round text-black/20 text-sm">speed</span>
                                                        <input
                                                            autoFocus
                                                            type="number"
                                                            placeholder="NEW ODOMETER"
                                                            className="flex-1 bg-transparent text-black font-black text-[10px] outline-none placeholder:text-black/30 uppercase tracking-wider"
                                                            value={kmInput}
                                                            onChange={(e) => setKmInput(e.target.value)}
                                                        />
                                                        <button className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/60 hover:bg-black/10 transition-colors group">
                                                            <span className="material-icons-round text-lg group-active:scale-90 transition-transform">qr_code_scanner</span>
                                                        </button>
                                                        <div className="w-px h-4 bg-black/10 mx-0.5"></div>
                                                        <button
                                                            onClick={() => {
                                                                setUpdatingKm(null);
                                                                setKmInput('');
                                                            }}
                                                            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black shadow-md active:scale-90 transition-all"
                                                        >
                                                            <span className="material-icons-round text-xl">done</span>
                                                        </button>
                                                    </motion.div>
                                                ) : (
                                                    <button
                                                        onClick={() => {
                                                            setUpdatingKm('kylo-summary');
                                                            setKmInput('4,000');
                                                        }}
                                                        className="w-full h-full bg-white text-black font-black rounded-full text-[10px] uppercase tracking-widest transition-all active:scale-95"
                                                    >
                                                        Update KM
                                                    </button>
                                                )}
                                            </motion.div>
                                        </div>
                                        <button
                                            onClick={() => toggleExpand('kylo')}
                                            className="flex w-full justify-center mt-3 text-gray-700 hover:text-gray-500 transition-colors"
                                        >
                                            <span className="material-icons-round">expand_more</span>
                                        </button>
                                    </motion.div>
                                )}

                                {expandedBike === 'dagger' ? (
                                    <motion.div
                                        key="dagger-expanded-card"
                                        layoutId="dagger-card"
                                        transition={springConfig}
                                        className="bg-[#121212] rounded-[2.5rem] p-0 shadow-2xl border border-white/5 overflow-hidden"
                                    >
                                        {/* Hero Image Section */}
                                        <motion.div layoutId="dagger-image-container" className="relative aspect-[4/3] w-full">
                                            <img alt="Suzuki V-Storm" className="w-full h-full object-cover" src={bikes[1].image} />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>

                                            <div className="absolute top-6 left-6">
                                                <motion.h4
                                                    layoutId="dagger-name"
                                                    className="text-3xl font-black text-white leading-tight tracking-tighter"
                                                >
                                                    Dagger
                                                </motion.h4>
                                                <motion.p
                                                    layoutId="dagger-model"
                                                    className="text-xs text-white/60 font-medium uppercase tracking-widest"
                                                >
                                                    Suzuki V-Storm
                                                </motion.p>
                                            </div>

                                            <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/60">
                                                <span className="material-icons-round">more_vert</span>
                                            </button>

                                            {/* Stats Overlay */}
                                            <motion.div
                                                layoutId="dagger-odom-stat"
                                                className="absolute bottom-6 left-0 right-0 flex justify-between px-8 text-center"
                                            >
                                                <div>
                                                    <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Services</p>
                                                    <p className="text-xl font-black text-white">8</p>
                                                </div>
                                                <div className="w-px h-8 bg-white/10 self-center"></div>
                                                <div>
                                                    <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Odometer</p>
                                                    <p className="text-xl font-black text-white">14,000 KM</p>
                                                </div>
                                                <div className="w-px h-8 bg-white/10 self-center"></div>
                                                <div>
                                                    <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Last Service</p>
                                                    <p className="text-xl font-black text-white">45 days</p>
                                                </div>
                                            </motion.div>
                                        </motion.div>

                                        <motion.div
                                            key="dagger-expanded-content"
                                            variants={contentVariants}
                                            initial="hidden"
                                            animate="visible"
                                            className="px-6 pt-8 pb-2"
                                        >
                                            {/* Docs Button */}
                                            <div className="flex justify-between items-center mb-8">
                                                <h5 className="text-xs font-bold text-gray-500">Service Log</h5>
                                                <button className="bg-white/10 hover:bg-white/20 text-white/80 text-[10px] font-black py-2 px-4 rounded-full border border-white/10 uppercase tracking-widest transition-all">
                                                    Vehicle Docs
                                                </button>
                                            </div>

                                            {/* Activity Log */}
                                            <div className="space-y-8 relative ml-2">
                                                <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-white/5"></div>

                                                <div className="relative flex gap-4 pl-8">
                                                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-blue-500/20 flex items-center justify-center z-10 border border-blue-500/20">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <h6 className="text-[13px] font-black text-white">Chain Lubrication</h6>
                                                            <span className="text-[10px] text-gray-600 font-bold">2 days ago</span>
                                                        </div>
                                                        <p className="text-[11px] text-white/80 font-bold">Regular maintenance</p>
                                                    </div>
                                                </div>

                                                <div className="relative flex gap-4 pl-8">
                                                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center z-10 border border-green-500/20">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <h6 className="text-[13px] font-black text-white">Full Service</h6>
                                                            <div className="text-right">
                                                                <p className="text-[10px] text-red-500 font-black">BDT 4,500</p>
                                                                <p className="text-[8px] text-gray-600 font-bold uppercase">45 days ago</p>
                                                            </div>
                                                        </div>
                                                        <p className="text-[11px] text-white/60 font-bold">Oil filter, Air filter, Spark plugs replaced</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Bottom Actions */}
                                            <div className="flex gap-3 mt-8 mb-4 h-[52px]">
                                                {updatingKm !== 'dagger' && (
                                                    <motion.div layout className="flex-1">
                                                        <Link to="/service-entry" className="w-full h-full bg-primary hover:bg-primary-dark text-black font-black rounded-full text-[10px] uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center">
                                                            Service
                                                        </Link>
                                                    </motion.div>
                                                )}
                                                <motion.div
                                                    layout
                                                    className={`${updatingKm === 'dagger' ? 'w-full' : 'flex-1'} relative h-full`}
                                                >
                                                    {updatingKm === 'dagger' ? (
                                                        <motion.div
                                                            initial={{ opacity: 0, scale: 0.95 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            className="w-full h-full bg-white rounded-full flex items-center px-4 gap-2 border-2 border-primary shadow-lg shadow-primary/20"
                                                        >
                                                            <span className="material-icons-round text-black/20 text-sm">speed</span>
                                                            <input
                                                                autoFocus
                                                                type="number"
                                                                placeholder="NEW ODOMETER"
                                                                className="flex-1 bg-transparent text-black font-black text-[10px] outline-none placeholder:text-black/30 uppercase tracking-wider"
                                                                value={kmInput}
                                                                onChange={(e) => setKmInput(e.target.value)}
                                                            />
                                                            <button className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/60 hover:bg-black/10 transition-colors group">
                                                                <span className="material-icons-round text-lg group-active:scale-90 transition-transform">qr_code_scanner</span>
                                                            </button>
                                                            <div className="w-px h-4 bg-black/10 mx-0.5"></div>
                                                            <button
                                                                onClick={() => {
                                                                    setUpdatingKm(null);
                                                                    setKmInput('');
                                                                }}
                                                                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black shadow-md active:scale-90 transition-all"
                                                            >
                                                                <span className="material-icons-round text-xl">done</span>
                                                            </button>
                                                        </motion.div>
                                                    ) : (
                                                        <button
                                                            onClick={() => {
                                                                setUpdatingKm('dagger');
                                                                setKmInput('14,000');
                                                            }}
                                                            className="w-full h-full bg-white text-black font-black rounded-full text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95"
                                                        >
                                                            Update KM
                                                        </button>
                                                    )}
                                                </motion.div>
                                            </div>

                                            {/* Sell Button */}
                                            <div className="mb-2 text-center scale-[0.7] origin-center">
                                                <button className="w-full bg-gradient-to-r from-[#FF3B30] to-[#FF453A] text-white font-black py-5 rounded-[1.5rem] text-sm uppercase tracking-widest shadow-lg shadow-red-500/20 active:scale-95 transition-all">
                                                    Sell Dagger
                                                </button>
                                                <div className="mt-3 flex items-center justify-center gap-2">
                                                    <span className="material-icons-round text-xs text-orange-600">report_problem</span>
                                                    <p className="text-[10px] text-orange-600 font-bold">Not enough history for Certification</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => toggleExpand('dagger')}
                                                className="w-full py-2 flex justify-center text-gray-700 hover:text-gray-500 transition-colors"
                                            >
                                                <span className="material-icons-round">expand_less</span>
                                            </button>
                                        </motion.div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="dagger-summary-card"
                                        layoutId="dagger-card"
                                        transition={springConfig}
                                        className="bg-[#121212] rounded-[2.5rem] p-6 shadow-xl border border-white/5"
                                    >
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="flex gap-4">
                                                <motion.div layoutId="dagger-image-container" className="w-14 h-14 rounded-2xl overflow-hidden border border-white/10 flex-shrink-0">
                                                    <img alt="Suzuki V-Storm" className="w-full h-full object-cover" src={bikes[1].image} />
                                                </motion.div>
                                                <div>
                                                    <motion.h4
                                                        layoutId="dagger-name"
                                                        className="text-xl font-black text-white leading-tight tracking-tight"
                                                    >
                                                        Dagger
                                                    </motion.h4>
                                                    <motion.p
                                                        layoutId="dagger-model"
                                                        className="text-[10px] text-gray-500 font-bold uppercase tracking-wider"
                                                    >
                                                        Suzuki V-Storm
                                                    </motion.p>
                                                </div>
                                            </div>
                                            <button className="text-gray-500">
                                                <span className="material-icons-round text-xl">more_vert</span>
                                            </button>
                                        </div>
                                        <motion.div
                                            layoutId="dagger-odom-stat"
                                            className="bg-white/5 rounded-3xl py-4 px-4 text-center mb-6 border border-white/5"
                                        >
                                            <p className="text-[8px] uppercase text-gray-500 font-black tracking-widest mb-1">Odometer</p>
                                            <p className="text-2xl font-black text-white">14,000 <span className="text-sm text-gray-500 font-bold ml-1">KM</span></p>
                                        </motion.div>
                                        <div className="flex gap-3 mb-2 h-[52px]">
                                            {updatingKm !== 'dagger-summary' && (
                                                <motion.div layout className="flex-1">
                                                    <Link to="/service-entry" className="w-full h-full bg-primary hover:bg-primary-dark text-black font-black rounded-full text-[10px] uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center">
                                                        Service
                                                    </Link>
                                                </motion.div>
                                            )}
                                            <motion.div
                                                layout
                                                className={`${updatingKm === 'dagger-summary' ? 'w-full' : 'flex-1'} relative h-full`}
                                            >
                                                {updatingKm === 'dagger-summary' ? (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.95 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        className="w-full h-full bg-white rounded-full flex items-center px-4 gap-2 border-2 border-primary shadow-lg shadow-primary/20"
                                                    >
                                                        <span className="material-icons-round text-black/20 text-sm">speed</span>
                                                        <input
                                                            autoFocus
                                                            type="number"
                                                            placeholder="NEW ODOMETER"
                                                            className="flex-1 bg-transparent text-black font-black text-[10px] outline-none placeholder:text-black/30 uppercase tracking-wider"
                                                            value={kmInput}
                                                            onChange={(e) => setKmInput(e.target.value)}
                                                        />
                                                        <button className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/60 hover:bg-black/10 transition-colors group">
                                                            <span className="material-icons-round text-lg group-active:scale-90 transition-transform">qr_code_scanner</span>
                                                        </button>
                                                        <div className="w-px h-4 bg-black/10 mx-0.5"></div>
                                                        <button
                                                            onClick={() => {
                                                                setUpdatingKm(null);
                                                                setKmInput('');
                                                            }}
                                                            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black shadow-md active:scale-90 transition-all"
                                                        >
                                                            <span className="material-icons-round text-xl">done</span>
                                                        </button>
                                                    </motion.div>
                                                ) : (
                                                    <button
                                                        onClick={() => {
                                                            setUpdatingKm('dagger-summary');
                                                            setKmInput('14,000');
                                                        }}
                                                        className="w-full h-full bg-white text-black font-black rounded-full text-[10px] uppercase tracking-widest transition-all active:scale-95"
                                                    >
                                                        Update KM
                                                    </button>
                                                )}
                                            </motion.div>
                                        </div>
                                        <button
                                            onClick={() => toggleExpand('dagger')}
                                            className="flex w-full justify-center mt-3 text-gray-700 hover:text-gray-500 transition-colors"
                                        >
                                            <span className="material-icons-round">expand_more</span>
                                        </button>
                                    </motion.div>
                                )}
                            </div>
                        )}
                    </LayoutGroup>
                </div>
            </motion.div>
        </>
    );
};

export default DashboardContent;
