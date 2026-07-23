"use client";

import React from 'react';
import Image from 'next/image';

export default function Section3() {
    return (
        <section
            id="ind-market"
            className="bg-gradient-to-b from-lime-200 via-lime-100 to-lime-150 py-12 sm:py-15 font-sans select-none overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">

                {/* 1. TOP ELEMENT: Heading */}
                <div className="border-b border-lime-300 pb-0 mb-5 w-full text-center sm:text-left">
                    <h2 className="text-xl font-light text-gray-900 tracking-tight sm:text-3xl uppercase">
                        <span className="font-extrabold text-lime-500">Industrial</span> Applications
                    </h2>
                </div>

                {/* 2. MIDDLE ELEMENT: The Single Image Container */}
                <div className="relative w-full aspect-[20/7.5] min-h-[200px] sm:min-h-[350px] rounded-2xl overflow-hidden shadow-md border border-white/60 bg-gray-100 mb-6 group">
                    <Image
                        src="/product-banner.png"
                        alt="Industrial Application Showcase"
                        fill
                        sizes="100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[.900]"
                        priority
                    />
                </div>

                {/* 3. BOTTOM ELEMENT: Paragraph Description */}
                <div className="max-w-5xl w-full text-center bg-white/60 backdrop-blur-sm p-4 sm:p-5 rounded-xl border border-lime-200/60 shadow-sm">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 leading-relaxed tracking-wide">
                        Pharmaceutical Industries, Food Industries, Cosmetic Industries and Chemical Industries
                    </h3>
                </div>

            </div>
        </section>
    );
}