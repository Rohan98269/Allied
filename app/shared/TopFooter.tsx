"use client";

import React from 'react';

export default function TopFooter() {
    return (
        <section className="relative bg-gray-950 py-20 sm:py-28 font-sans overflow-hidden border-t border-b border-gray-800">

            {/* ================= Background Image Layer ================= */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-15 pointer-events-none mix-blend-luminosity"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1920')`
                }}
            />

            {/* Content Container (Forced relative and z-10 to sit cleanly on top of the image) */}
            <div className="relative z-10 max-w-[100rem] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center text-center">

                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-gray-100 leading-relaxed max-w-4xl tracking-wide">
                        We design and develop an excellent range of{" "}
                        <span className="font-bold text-lime-500">Punch and Die cabinets</span>,
                        which are well appreciated by our global clients for their immaculate design
                        and utility value.
                    </h2>

                </div>
            </div>
        </section>
    );
}