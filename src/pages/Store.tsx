
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Store: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState(0);

    // Mock Data
    const categories = [
        { name: 'Parts', icon: 'two_wheeler' },
        { name: 'Gear', icon: 'sports_motorsports' },
        { name: 'Oil', icon: 'local_gas_station' },
        { name: 'Tools', icon: 'build' },
    ];

    const recommendedParts = [
        {
            id: 1,
            name: 'Front Brake Pads',
            category: 'BRAKES',
            price: 'BDT 850',
            vehicle: 'KYLO',
            vehicleModel: 'Honda Hornet 160r',
            reason: 'Due for replacement',
            urgency: 'high',
            image: '/assets/store/brake-pads.png'
        },
        {
            id: 2,
            name: 'High-Flow Air Filter',
            category: 'FILTERS',
            price: 'BDT 320',
            vehicle: 'KYLO',
            vehicleModel: 'Honda Hornet 160r',
            reason: 'Recommended with oil change',
            urgency: 'medium',
            image: '/assets/store/air-filter.png'
        },
        {
            id: 3,
            name: 'Chain Lubricant',
            category: 'MAINTENANCE',
            price: 'BDT 450',
            vehicle: 'DAGGER',
            vehicleModel: 'Suzuki V-Storm',
            reason: 'Regular maintenance',
            urgency: 'low',
            image: '/assets/store/chain-lube.png'
        }
    ];

    const products = [
        {
            id: 1,
            name: 'Akrapovic Slip-On Line Carbon',
            category: 'EXHAUST',
            price: 'BDT 450',
            image: '/assets/store/exhaust.png'
        },
        {
            id: 2,
            name: 'Motul 7100 4T 10W-40 Synthetic',
            category: 'LUBRICANTS',
            price: 'BDT 65',
            image: '/assets/store/engine-oil.png'
        },
        {
            id: 3,
            name: 'Brembo Racing Brake Disc Set',
            category: 'BRAKES',
            price: 'BDT 280',
            oldPrice: 'BDT 320',
            sale: true,
            image: '/assets/store/brake-disc.png'
        },
        {
            id: 4,
            name: 'AGV Pista GP RR Carbon',
            category: 'SAFETY',
            price: 'BDT 1,400',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJt1F3HDxW6VKuYFVD_srse0gMFn1ysD4eLgLRRrxVeFW93KxetTnh99WVWgUNOw6lwGOCdFz5JJbv6vqWBP4HJASMSAaJsaEYIB8RU0B0979F33_kgi6ntmlS7bKscj0qrkNNcdF097--93bH3AYnV6d1LoJ48sXeJcIHIA2gQ3LjqD4SV5LEIxLf7dr7dmA5akPNAjlzp1Tlr9XvukfTkNVfkJrGBVaX1vlgWZm1wpW-W8uQOyM8DDcFuH4UlsQaOrR-v5vNHQ'
        }
    ];

    return (
        <div className="w-full h-full flex flex-col">
            {/* Header - customized for overlay */}
            {/* Header - customized for overlay */}
            <header className="px-5 pt-6 pb-4 flex items-center justify-between relative">
                <div className="flex-1 flex justify-start">
                    <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                        <span className="material-icons-round text-2xl">expand_more</span>
                    </Link>
                </div>
                <h1 className="text-sm font-bold uppercase tracking-widest text-gray-500 absolute left-1/2 transform -translate-x-1/2">Store</h1>
                <div className="flex-1 flex justify-end gap-2">
                    <button className="w-10 h-10 rounded-full bg-[#1C1C1E] flex items-center justify-center text-white active:scale-95 transition-transform border border-white/5 shadow-soft">
                        <span className="material-icons-round text-xl">favorite_border</span>
                    </button>
                    <button className="relative w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black shadow-glow active:scale-95 transition-transform">
                        <span className="material-icons-round text-xl">shopping_bag</span>
                        <span className="absolute -top-1 -right-1 bg-accent-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
                    </button>
                </div>
            </header>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-32 rounded-t-[2.5rem] overflow-hidden">
                {/* Search */}
                <div className="px-5 mb-6">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search parts, accessories..."
                            className="w-full bg-[#1C1C1E] text-white rounded-2xl py-4 pl-12 pr-4 border border-white/5 focus:border-primary/50 focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-500 font-medium shadow-soft"
                        />
                        <span className="material-icons-round absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl">search</span>
                    </div>
                </div>

                {/* Banner */}
                <div className="mx-5 mb-8 relative w-auto h-48 rounded-3xl overflow-hidden shadow-lg group">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJt1F3HDxW6VKuYFVD_srse0gMFn1ysD4eLgLRRrxVeFW93KxetTnh99WVWgUNOw6lwGOCdFz5JJbv6vqWBP4HJASMSAaJsaEYIB8RU0B0979F33_kgi6ntmlS7bKscj0qrkNNcdF097--93bH3AYnV6d1LoJ48sXeJcIHIA2gQ3LjqD4SV5LEIxLf7dr7dmA5akPNAjlzp1Tlr9XvukfTkNVfkJrGBVaX1vlgWZm1wpW-W8uQOyM8DDcFuH4UlsQaOrR-v5vNHQ"
                        alt="Helmet Sale"
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent flex flex-col justify-center px-6">
                        <span className="text-primary font-bold text-xs uppercase tracking-widest mb-2">Summer Sale</span>
                        <h2 className="text-white text-3xl font-black leading-tight mb-4">20% OFF<br />Helmets</h2>
                        <button className="bg-white text-black text-xs font-bold py-2.5 px-6 rounded-full w-fit hover:bg-gray-100 transition-all active:scale-95 shadow-lg">
                            SHOP NOW
                        </button>
                    </div>
                </div>

                {/* Recommended for Your Vehicles */}
                <div className="px-5 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">Recommended for Your Vehicles</h3>
                    </div>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar">
                        {recommendedParts.map((part) => (
                            <div key={part.id} className="relative w-32 h-32 bg-[#1C1C1E] rounded-2xl border border-white/5 overflow-hidden flex-shrink-0 group active:scale-95 transition-all shadow-sm">
                                {/* Background Image */}
                                <div className="absolute inset-0 p-3 flex items-center justify-center bg-black/20">
                                    <img src={part.image} alt={part.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                </div>

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />

                                {/* Badges - Top Left */}
                                {part.urgency === 'high' && (
                                    <div className="absolute top-2 left-2 bg-accent-red text-white text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide shadow-sm z-10">
                                        !
                                    </div>
                                )}

                                {/* Bottom Content */}
                                <div className="absolute bottom-0 left-0 w-full p-3 flex flex-col justify-end z-10">
                                    <p className="text-[7px] font-bold text-gray-400 uppercase tracking-wider mb-0.5 truncate">{part.category}</p>
                                    <h4 className="text-[10px] font-bold text-white leading-tight truncate mb-1">{part.name}</h4>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-primary">{part.price}</span>
                                        <button className="w-5 h-5 rounded-full bg-white/10 hover:bg-primary hover:text-black flex items-center justify-center text-white transition-colors backdrop-blur-sm">
                                            <span className="material-icons-round text-xs">add</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Categories */}
                <div className="px-5 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">Categories</h3>
                        <button className="text-primary text-[10px] font-bold uppercase tracking-wider active:text-primary-dark transition-colors">See All</button>
                    </div>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar">
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveCategory(index)}
                                className="flex flex-col items-center gap-2 min-w-[72px] group flex-shrink-0"
                            >
                                <div className={`w-[72px] h-[72px] rounded-2xl flex items-center justify-center transition-all duration-300 border ${activeCategory === index ? 'bg-[#1C1C1E] border-primary text-primary shadow-[0_0_15px_rgba(0,214,86,0.2)]' : 'bg-[#1C1C1E] border-white/5 text-gray-400 group-hover:border-gray-600 group-hover:text-white'}`}>
                                    <span className="material-icons-round text-2xl">{cat.icon}</span>
                                </div>
                                <span className={`text-xs font-medium transition-colors ${activeCategory === index ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>{cat.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Popular Parts */}
                <div className="px-5">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500 mb-4">Popular Parts</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {products.map((product) => (
                            <div key={product.id} className="bg-[#1C1C1E] rounded-[1.5rem] p-3 border border-white/5 shadow-sm hover:border-white/10 transition-all active:scale-[0.98]">
                                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-black/20 mb-3 group">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500" />
                                    <button className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors">
                                        <span className="material-icons-round text-sm">favorite_border</span>
                                    </button>
                                    {product.sale && (
                                        <div className="absolute top-2 left-2 bg-accent-red text-white text-[9px] font-black px-2 py-1 rounded uppercase tracking-wide">
                                            SALE
                                        </div>
                                    )}
                                </div>
                                <div className="mb-3">
                                    <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-1">{product.category}</p>
                                    <h4 className="text-sm font-bold text-white leading-tight line-clamp-2 h-10">{product.name}</h4>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        {product.oldPrice && <span className="block text-[10px] text-gray-600 line-through">{product.oldPrice}</span>}
                                        <span className="text-base font-bold text-white">{product.price}</span>
                                    </div>
                                    <button className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary hover:text-black flex items-center justify-center text-white transition-all active:scale-90 border border-white/5">
                                        <span className="material-icons-round text-lg">add</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>


            {/* Ambient Background Gradient */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]" style={{ background: 'radial-gradient(circle at 50% -10%, rgba(0, 214, 86, 0.05), transparent 70%)' }}></div>
        </div>
    );
};

export default Store;

