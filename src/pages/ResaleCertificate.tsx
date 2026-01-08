import React from 'react';

const ResaleCertificate: React.FC = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased selection:bg-primary selection:text-black min-h-screen max-w-md mx-auto relative pb-24">
            <div className="sticky top-0 z-50 flex items-center bg-background-light dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-white/5">
                <button className="text-white flex size-10 shrink-0 items-center justify-center rounded-full active:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-2xl">arrow_back</span>
                </button>
                <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-2">Certificate</h2>
                <div className="flex w-10 items-center justify-end">
                    <button className="text-primary text-sm font-bold leading-normal tracking-[0.015em] shrink-0 active:opacity-70 transition-opacity flex items-center gap-1">
                        <span className="material-symbols-outlined text-[20px]">ios_share</span>
                    </button>
                </div>
            </div>

            <main className="flex-1 p-4 flex flex-col items-center gap-6 pb-24">
                <div className="w-full relative bg-surface-dark rounded-xl border border-white/10 shadow-2xl overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary/60 via-primary to-primary/60"></div>
                    <div className="p-5 pb-0 flex justify-between items-start relative z-10">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Official Document</p>
                            <h1 className="text-xl font-bold text-white tracking-tight">Resale Value<br />Certificate</h1>
                        </div>
                        <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 px-2 py-1 rounded text-primary">
                            <span className="material-symbols-outlined text-[16px] fill-1">verified</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
                        </div>
                    </div>

                    <div className="px-5 pt-8 pb-6 text-center relative z-10">
                        <p className="text-sm text-gray-400 mb-2">Estimated Added Value</p>
                        <div className="inline-block relative">
                            <h2 className="text-primary text-4xl font-extrabold tracking-tight">+BDT 2,300 — BDT 4,500</h2>
                        </div>
                    </div>

                    <div className="w-full h-40 bg-surface-darker relative border-y border-white/5">
                        <img alt="Motorcycle" className="w-full h-full object-cover opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnhm4kamjCsAv_MVee8NSwBjxaJFi6XMeR1hH3dB-QE3g5SFFIz3OGYvvfTNMMwuozCUBaToi6uLYRhdXiDqWXG79CXhuk4Uoyq_W3uumYe9-opcm9Sg62A-XVhcOHbYjBe5ggaLsel6qSa-jxHi6nt4ucVtUxITO3D5ISVPw0BiwJ5Porl-ceaVbgdr8xOcw93xgsx1tlvtwtQEMQdQWPA3JAzVbL8Td5nSz8G-YoplsuAOlNZo969s98H-PgGSQ-qnW_NroGdg" />
                        <div className="absolute bottom-3 left-5">
                            <h3 className="text-white font-bold text-lg leading-none">Yamaha MT-07</h3>
                            <p className="text-gray-400 text-xs mt-0.5">2021 Model Year</p>
                        </div>
                    </div>
                </div>
            </main>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-dark via-background-dark to-transparent pt-8 max-w-md mx-auto z-40">
                <button className="w-full bg-primary hover:bg-primary/90 text-background-dark font-bold text-base py-4 rounded-lg shadow-glow flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                    <span className="material-symbols-outlined">download</span>
                    Download PDF
                </button>
            </div>
        </div>
    );
};

export default ResaleCertificate;
