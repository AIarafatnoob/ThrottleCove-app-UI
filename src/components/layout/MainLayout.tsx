import React, { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useDragControls, useMotionValue, animate } from 'framer-motion';
import ProfileHeader from './ProfileHeader';

const MainLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const dragControls = useDragControls();
    const y = useMotionValue(0);
    const scrollContainerRef = React.useRef<HTMLDivElement>(null);

    // We only want to show the overlay animation if we are NOT on the root path
    const isOverlayOpen = location.pathname !== '/';

    const handleDragEnd = (_: any, info: any) => {
        const threshold = 100;
        const velocityThreshold = 100;

        // If dragged down far enough or fast enough
        if (info.offset.y > threshold || info.velocity.y > velocityThreshold) {
            navigate('/');
        } else {
            animate(y, 0);
        }
    };

    // Custom touch handling for the content area
    useEffect(() => {
        const element = scrollContainerRef.current;
        if (!element) return;

        let startY = 0;
        let startX = 0;
        let isDragging = false;
        let isHorizontalSwipe = false;
        let canDrag = false;

        // Helper to check if any element up to the container is scrolled down
        const isAnyAncestorScrolled = (target: EventTarget | null): boolean => {
            let current = target as HTMLElement | null;
            while (current && current !== element && element.contains(current)) {
                // Check if element is vertically scrollable and scrolled down
                const overflowY = window.getComputedStyle(current).overflowY;
                const isScrollable = overflowY === 'auto' || overflowY === 'scroll';

                if (isScrollable && current.scrollTop > 0) {
                    return true;
                }
                current = current.parentElement;
            }
            // Finally check the container itself
            return element.scrollTop > 0;
        };

        const handleTouchStart = (e: TouchEvent) => {
            // Check if we are touching something that is already scrolled down
            // If any ancestor is scrolled down, we should NOT drag specific "pull down" logic, 
            // because the user probably wants to scroll UP.
            if (!isAnyAncestorScrolled(e.target)) {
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
            if (!canDrag) return;
            // If we already decided this is a horizontal swipe, let native scrolling handle it
            if (isHorizontalSwipe) return;

            const currentY = e.touches[0].clientY;
            const currentX = e.touches[0].clientX;
            const deltaY = currentY - startY;
            const deltaX = currentX - startX;

            // If we haven't locked a direction yet
            if (!isDragging) {
                // If moving UP, or if delta is very small, do nothing yet
                if (deltaY < 0) return;

                // Check for horizontal dominance
                if (Math.abs(deltaX) > Math.abs(deltaY)) {
                    isHorizontalSwipe = true;
                    return;
                }

                // Check for vertical dominance (pulling down)
                // We add a little threshold to be sure
                if (deltaY > 5 && deltaY > Math.abs(deltaX)) {
                    isDragging = true;
                }
            }

            // If we are dragging vertical
            if (isDragging && deltaY > 0) {
                // If we are dragging, we definitely prevent default to stop any bouncing/scrolling
                if (e.cancelable) e.preventDefault();
                // Apply resistance
                y.set(deltaY / 2);
            } else if (isDragging) {
                // If we reversed back to top
                y.set(0);
            }
        };

        const handleTouchEnd = () => {
            if (isDragging) {
                const currentY = y.get();
                const threshold = 100;

                if (currentY > threshold) {
                    navigate('/');
                } else {
                    animate(y, 0, {
                        type: "spring",
                        stiffness: 300,
                        damping: 30
                    });
                }
                isDragging = false;
            }
            canDrag = false;
            isHorizontalSwipe = false;
        };

        // Passive: false is required to use preventDefault
        element.addEventListener('touchstart', handleTouchStart, { passive: true });
        element.addEventListener('touchmove', handleTouchMove, { passive: false });
        element.addEventListener('touchend', handleTouchEnd);

        return () => {
            element.removeEventListener('touchstart', handleTouchStart);
            element.removeEventListener('touchmove', handleTouchMove);
            element.removeEventListener('touchend', handleTouchEnd);
        };
    }, [isOverlayOpen, navigate, y]);


    return (
        <div id="app-frame" className="w-[393px] mx-auto h-[852px] relative bg-black text-gray-900 dark:text-white font-sans overflow-hidden flex flex-col shadow-2xl my-8 rounded-[40px]">
            {/* Persistent Header */}
            <ProfileHeader />

            {/* Background Content (Dashboard) */}
            <div className="flex-1 overflow-hidden relative flex flex-col z-0">
                {children}
            </div>

            {/* Overlay Content (The Outlet) */}
            <AnimatePresence>
                {isOverlayOpen && (
                    <motion.div
                        key={
                            ['/license', '/registration', '/tax-token'].includes(location.pathname)
                                ? 'documents-carousel'
                                : location.pathname
                        }
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        drag="y"
                        dragListener={false} // Only dragControls or our custom logic moves this
                        dragControls={dragControls}
                        dragConstraints={{ top: 0 }}
                        dragElastic={0.1}
                        onDragEnd={handleDragEnd}
                        className="absolute inset-x-0 bottom-0 bg-surface-dark z-40 rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
                        style={{
                            top: '134px',
                            y // Bind the custom motion value
                        }}
                    >
                        {/* Drag Handle */}
                        <div
                            className="w-full flex justify-center pt-5 pb-3 cursor-grab active:cursor-grabbing touch-none z-50 flex-shrink-0"
                            onPointerDown={(e) => dragControls.start(e)}
                        >
                            <div className="w-12 h-1.5 rounded-full bg-gray-600/50"></div>
                        </div>

                        {/* Content */}
                        <div
                            ref={scrollContainerRef}
                            className="flex-1 overflow-y-auto no-scrollbar relative touch-pan-y rounded-t-[2.5rem] overflow-hidden"
                        >
                            <Outlet />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Global background decoration */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] opacity-30 dark:opacity-20" style={{ background: 'radial-gradient(circle at 50% 10%, rgba(0, 214, 86, 0.15), transparent 60%)' }}></div>
        </div>
    );
};

export default MainLayout;
