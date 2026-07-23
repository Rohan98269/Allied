"use client";


import React from 'react';
import {
    HeartHandshake, // For Client Satisfaction
    Users,          // For Skilled Staff (or HardHat / Award)
    Briefcase,      // For Projects (or Milestone / Layers)
    Scale           // For Shared Values (or Handshake / Component)
} from 'lucide-react';

const FEATURES = [
    {
        title: "Client Satisfaction",
        description: "Delivering exceptional value and precision that earns the long-term trust of our global pharmaceutical partners.",
        icon: HeartHandshake,
    },
    {
        title: "Skilled Staff",
        description: "Engineered by a team of technical specialists dedicated to maintaining the highest cGMP compliance and manufacturing standards.",
        icon: Users,
    },
    {
        title: "Projects Completed",
        description: "Successfully deploying bespoke tooling solutions and tablet compression systems across diverse industrial landscapes.",
        icon: Briefcase,
    },
    {
        title: "Shared Values",
        description: "Built on a foundation of integrity, transparent operations, and a relentless commitment to absolute product quality.",
        icon: Scale,
    },
];

const CLIENTS = [
    { name: "Abbott", logo: "/abbott-logo.jpg" },
    { name: "Aurobindo", logo: "/apotex.png" },
    { name: "USV", logo: "/usv.jpg" },
    { name: "Pfizer", logo: "/logo1.jpg" },
    { name: "Novartis", logo: "/logo2.png" },
    { name: "Mylan", logo: "/julphar.jpg" }
];

export default function WhatMakeUs() {
    // Duplicating array references guarantees smooth seamless infinite transitions
    const extendedClientsList = [...CLIENTS, ...CLIENTS, ...CLIENTS];

    return (
        <>
            {/* Global Keyframes Injection (Ensures Right-To-Left Animation works even without tailwind.config setup) */}
            <style jsx global>{`
                @keyframes marqueeLoop {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-33.333%); }
                }
                .custom-animate-marquee {
                    animation: marqueeLoop 25s linear infinite;
                }
            `}</style>

            <section className="bg-white py-16 sm:py-24 font-sans select-none">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Fixed text typo & non-functional parent group-hover references */}
                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-8">
                        What Makes Us <span className="text-lime-500">Different</span>
                    </h2>

                    {/* Features Grid Layout */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                        {FEATURES.map((item, index) => {
                            const IconComponent = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="group flex flex-col items-start bg-white p-6 rounded-2xl border border-lime-300 shadow-sm transition-all duration-300 hover:shadow-md hover:border-lime-400 transform hover:-translate-y-1"
                                    style={{
                                        animationDelay: `${(index % 3) * 0.3 + 0.3}s`
                                    }}
                                >
                                    {/* Icon Box */}
                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gray-50 text-gray-700 transition-colors group-hover:bg-lime-500 group-hover:text-white">
                                        <IconComponent className="h-6 w-6 stroke-[1.75]" />
                                    </div>

                                    {/* Content Details */}
                                    <div className="flex-1">
                                        <h4 className="text-xl font-bold text-gray-900 tracking-tight mb-2.5 transition-colors group-hover:text-lime-500">
                                            {item.title}
                                        </h4>
                                        <p className="text-sm text-gray-600 leading-relaxed font-normal">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Clients Running Logo Banner */}
            <section className="client-section bg-white py-12 border-t border-b border-gray-100 overflow-hidden font-sans select-none">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
                    <h3 className="text-center text-xs font-semibold tracking-widest text-gray-400 uppercase">
                        Trusted by Industry Leaders
                    </h3>
                </div>

                {/* Viewport Boundary Window */}
                <div className="relative w-full flex overflow-x-hidden group">
                    {/* Visual Edge Softening Gradients */}
                    <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                    {/* Infinite Marquee Track Container (Supports dynamic hover play state pausing) */}
                    <div className="flex gap-16 shrink-0 custom-animate-marquee min-w-full items-center group-hover:[animation-play-state:paused] pr-16">
                        {extendedClientsList.map((client, index) => (
                            <div
                                key={`${client.name}-${index}`}
                                className="w-36 sm:w-44 h-16 sm:h-20 shrink-0 flex items-center justify-center filter grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                            >
                                <img
                                    src={client.logo}
                                    alt={`${client.name} corporate identity logo`}
                                    className="max-w-full max-h-full object-contain pointer-events-none"
                                    loading="lazy"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                        const parent = target.parentElement;
                                        if (parent) {
                                            parent.innerHTML = `<span class="text-xs font-bold text-gray-400 border border-dashed border-gray-200 px-3 py-1.5 rounded">${client.name}</span>`;
                                        }
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}