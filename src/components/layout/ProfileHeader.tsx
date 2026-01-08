import React from 'react';
import emblem from '../../assets/Emblem.svg';

const ProfileHeader: React.FC = () => {
    return (
        <header className="px-5 pt-14 pb-4 flex items-center justify-between flex-shrink-0 z-30 relative bg-black">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <img
                        alt="Profile of Arafat Rahman"
                        className="w-10 h-10 rounded-full border-2 border-primary object-cover shadow-sm"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuALb01cL7_741uDUcTrHLkjaYe2Ul-AaY_HpBScx9_cx2ucvIFAmYLBEOfFUQx5VvfyHaqJ0ZK5kMCYhUXse5JCBV7PhHgw--TGj9LLX9y4llNiBZiTfgDduYJCk3XhzFGVZHIpnxDM0QRheZiRzabGs6IL1Omr3rCJhfe_BlLggt7urZK6QCt10G7e8piuGWSReYHfP5Kzj4dkeMzh2q_JBfgRmjagmPGN8d-XJD-6SwD86xkOk5Zx0C_GrWZu3U4a_akQlAIkyg"
                    />
                </div>
                <div>
                    <p className="text-[10px] text-white/60 font-medium">Welcome Back!</p>
                    <h1 className="text-xl font-black text-white leading-tight tracking-tight">Arafat Rahman</h1>
                    <p className="text-[10px] text-white/40 font-medium uppercase tracking-wider">Road Captain • Silver</p>
                </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white active:scale-95 transition-all border border-white/10 overflow-hidden">
                <img src={emblem} alt="ThrottleCove Emblem" className="w-full h-full object-cover" />
            </button>
        </header>
    );
};

export default ProfileHeader;
