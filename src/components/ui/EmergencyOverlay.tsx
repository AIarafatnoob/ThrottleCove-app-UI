import React from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';

interface EmergencyOverlayProps {
    onDismiss: () => void;
}

const EmergencyOverlay: React.FC<EmergencyOverlayProps> = ({ onDismiss }) => {
    const overlayRoot = document.getElementById('app-frame');

    const content = (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center"
            style={{
                background: 'radial-gradient(circle at center, #FF3B30 0%, #8B0000 100%)'
            }}
        >
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(255,255,255,0.4)]"
            >
                <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="material-icons-round text-5xl text-red-600"
                >
                    sos
                </motion.span>
            </motion.div>

            <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-4xl font-black text-white uppercase tracking-tighter mb-4"
            >
                Emergency Activated
            </motion.h1>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-white/90 font-bold mb-10 leading-tight"
            >
                Your emergency contacts have been notified with your current location.
            </motion.p>

            <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="w-full max-w-sm bg-black/30 rounded-[2rem] p-6 backdrop-blur-md mb-10 border border-white/20 text-left"
            >
                {/* Rider Info */}
                <div className="mb-6">
                    <p className="text-[10px] uppercase text-white/50 font-black tracking-widest mb-3">Rider Identity</p>
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-black text-white tracking-tight">Arafat Rahman</h2>
                            <p className="text-sm text-white/70 font-bold">+880 1712 345 678</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] uppercase text-red-400 font-black tracking-widest mb-1">Blood</p>
                            <p className="text-3xl font-black text-white">O+</p>
                        </div>
                    </div>
                </div>

                <div className="h-px w-full bg-white/10 mb-6"></div>

                {/* Emergency Contact */}
                <div>
                    <p className="text-[10px] uppercase text-white/50 font-black tracking-widest mb-3">Emergency Contact</p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
                            <span className="material-icons-round text-white">phone</span>
                        </div>
                        <div>
                            <p className="text-lg font-black text-white">Mom & Dad</p>
                            <p className="text-sm text-white/70 font-bold tracking-tight">01700-000000</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <motion.button
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6 }}
                onClick={onDismiss}
                className="bg-white text-red-600 font-black py-4 px-12 rounded-full uppercase tracking-widest shadow-2xl active:scale-95 transition-transform"
            >
                Dismiss
            </motion.button>
        </motion.div>
    );

    if (!overlayRoot) return content;
    return createPortal(content, overlayRoot);
};

export default EmergencyOverlay;
