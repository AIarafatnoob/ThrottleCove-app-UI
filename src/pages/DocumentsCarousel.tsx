import React, { useRef, useState, useLayoutEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LicenseView from './LicenseView';
import RegistrationView from './RegistrationView';
import TaxTokenView from './TaxTokenView';

const VIEWS = [
    { component: <LicenseView />, path: '/license', id: 'license' },
    { component: <RegistrationView />, path: '/registration', id: 'registration' },
    { component: <TaxTokenView />, path: '/tax-token', id: 'tax-token' },
];

const DocumentsCarousel: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const location = useLocation();
    const navigate = useNavigate();

    // Determine initial index from URL
    const getInitialIndex = () => {
        const foundIndex = VIEWS.findIndex(v => location.pathname.includes(v.id));
        return foundIndex !== -1 ? foundIndex : 0; // Default to License
    };

    const [currentIndex, setCurrentIndex] = useState(getInitialIndex); // Initialize with function
    const [isResetting, setIsResetting] = useState(false);

    // Calculate Prev, Curr, Next indices for the infinite loop
    const prevIndex = (currentIndex - 1 + VIEWS.length) % VIEWS.length;
    const nextIndex = (currentIndex + 1) % VIEWS.length;

    // Items to render: [Prev, Curr, Next]
    // We always render exactly 3 items. the middle one is the current one.
    const renderedViews = [VIEWS[prevIndex], VIEWS[currentIndex], VIEWS[nextIndex]];

    const scrollToMiddle = (instant = true) => {
        if (scrollRef.current) {
            const width = scrollRef.current.offsetWidth;
            // Scroll to the middle element (index 1)
            scrollRef.current.scrollTo({
                left: width,
                behavior: instant ? 'auto' : 'smooth'
            });
        }
    };

    // On Mount: Scroll to middle instantly
    useLayoutEffect(() => {
        scrollToMiddle(true);
    }, []);

    // Sync state if URL changes externally (e.g. back button)
    useLayoutEffect(() => {
        const newIndex = getInitialIndex();
        if (newIndex !== currentIndex) {
            setCurrentIndex(newIndex);
            // When index changes, we need to reset the scroll to middle to match the new rendered order.
            setIsResetting(true);
        }
    }, [location.pathname]);

    // After we update the index (and thus the rendered views), silently reset scroll to the middle
    useLayoutEffect(() => {
        if (isResetting) {
            scrollToMiddle(true);
            // Allow scroll events again after a frame
            const timer = setTimeout(() => {
                setIsResetting(false);
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [currentIndex, isResetting]);

    // Scroll Handler
    const handleScroll = () => {
        if (!scrollRef.current || isResetting) return;

        // Debounce the check to wait for snap to settle
        clearTimeout((window as any).scrollTimeout);
        (window as any).scrollTimeout = setTimeout(() => {
            if (!scrollRef.current) return;

            const width = scrollRef.current.offsetWidth;
            const scrollLeft = scrollRef.current.scrollLeft;
            const snapIndex = Math.round(scrollLeft / width);

            // 1 is the center/neutral position. If we are not at 1, we swiped.
            if (snapIndex !== 1) {
                let newIndex = currentIndex;

                if (snapIndex === 0) {
                    // Scrolled Left -> Go to Prev
                    newIndex = prevIndex;
                } else if (snapIndex === 2) {
                    // Scrolled Right -> Go to Next
                    newIndex = nextIndex;
                }

                // If index actually changed
                if (newIndex !== currentIndex) {
                    setIsResetting(true); // Lock checks and prepare for reset
                    setCurrentIndex(newIndex);
                    navigate(VIEWS[newIndex].path, { replace: true });
                }
            }
        }, 150);
    };

    return (
        <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="w-full h-[calc(100vh-80px)] overflow-x-auto overflow-y-hidden flex snap-x snap-mandatory no-scrollbar"
            // Use auto behavior during reset to prevent visual scrolling
            style={{
                scrollBehavior: isResetting ? 'auto' : 'smooth',
            }}
        >
            {renderedViews.map((view, i) => (
                <div
                    // Using index in key ensures we reuse the DOM slots [0, 1, 2].
                    // This is important for the visual trick of 'shifting' content.
                    key={i}
                    className="min-w-full snap-center snap-always h-full overflow-y-auto no-scrollbar rounded-t-[2.5rem] overflow-hidden"
                    style={{ scrollSnapStop: 'always' }}
                >
                    {view.component}
                </div>
            ))}
        </div>
    );
};

export default DocumentsCarousel;
