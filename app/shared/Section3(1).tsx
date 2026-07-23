"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Mock Data for Production Safety
const PROJECT_IMAGES = [
    { id: 1, src: '/product1.png', alt: 'Engineers reviewing blueprints on site' },
    { id: 2, src: '/product2.png', alt: 'Construction workers assembling concrete formwork' },
    { id: 3, src: '/product3.png', alt: 'Modern industrial style apartment exterior' },
    { id: 4, src: '/product1.png', alt: 'Engineers reviewing blueprints on site' },
    { id: 5, src: '/product2.png', alt: 'Construction workers assembling concrete formwork' },
    { id: 6, src: '/product3.png', alt: 'Modern industrial style apartment exterior' },
    { id: 7, src: '/product1.png', alt: 'Engineers reviewing blueprints on site' },
    { id: 8, src: '/product2.png', alt: 'Construction workers assembling concrete formwork' },
    { id: 9, src: '/product3.png', alt: 'Modern industrial style apartment exterior' },
];

const PROJECT_DETAILS = [
    { label: 'Clients:', value: 'Ethan Hunt' },
    { label: 'Completion:', value: 'February 5th, 2017' },
    { label: 'Project Type:', value: 'Villa, Residence' },
];

export default function LatestProjectSection() {
    const carouselRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (carouselRef.current) {
            const scrollAmount = carouselRef.current.clientWidth * 0.75;
            carouselRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="relative w-full  bg-white py-12 lg:py-15 overflow-hidden border ">
            {/* Background blueprint decorative watermark styling */}
            <div
                className="absolute  inset-y-0 right-0 w-full lg:w-1/2 opacity-5 pointer-events-none mix-blend-multiply bg-cover bg-right z-0 "
                style={{ backgroundImage: "url('/blueprint-watermark.jpg')" }}
                aria-hidden="true"
            />

            <div className="max-w-7xl border-2 border-lime-300 py-12 rounded-lg mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

                    {/* ================= LEFT SIDE: CAROUSEL PART ================= */}
                    <div className="relative col-span-1 lg:col-span-7 w-full group bg-gradient-to-br from-lime-100 via-lime-200 to-lime-400">

                        {/* Split background layout blocks similar to the reference screen layout */}
                        <div className="absolute inset-y-0 -left-4 sm:-left-6 lg:-left-8 w-[55%] bg-gray-100 -z-10 rounded-r-sm" aria-hidden="true" />

                        {/* Navigation Controls */}
                        <button
                            onClick={() => scroll('left')}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-black/70 hover:bg-black text-white p-2 shadow-lg backdrop-blur-xs transition focus:outline-hidden focus:ring-2 focus:ring-lime-500"
                            aria-label="Previous slide"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <button
                            onClick={() => scroll('right')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-black/70 hover:bg-black text-white p-2 shadow-lg backdrop-blur-xs transition focus:outline-hidden focus:ring-2 focus:ring-lime-500"
                            aria-label="Next slide"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>

                        {/* Carousel Container */}
                        <div
                            ref={carouselRef}
                            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none py-2 "
                            style={{ scrollbarWidth: 'none' }}
                        >
                            {PROJECT_IMAGES.map((img, idx) => (
                                <div
                                    key={img.id}
                                    className={`relative shrink-0 snap-start  h-[350px] sm:h-[450px] lg:h-[350px] shadow-md overflow-hidden
                    ${idx === 0 ? 'w-[75%] sm:w-[65%]' : 'w-[55%] sm:w-[45%]'}`}
                                >
                                    <Image
                                        src={img.src}
                                        alt={img.alt}
                                        fill
                                        sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 40vw"
                                        priority={idx === 0}
                                        className="object-cover object-center transition duration-500 hover:scale-[1.03]"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ================= RIGHT SIDE: INFO PART ================= */}
                    <div className="col-span-1 lg:col-span-5 flex flex-col justify-center border-l-2 border-lime-300 p-4 rounded-sm ">

                        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-950 tracking-tight  mb-3">
                            Our Latest Project <span className="text-lime-500">Industrial Style Apartment</span>
                        </h2>

                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                            Praesent pharetra orci odio, ut mattis tellus ullamcorper ornare.
                            Suspendisse ullamcorper metus in erat viverra, vehicula pharetra dolor accumsan.
                            In arcu ex, rutrum finibus malesuada.
                        </p>

                        {/* Spec Table Breakdown */}
                        <div className="border-t border-gray-100 mb-6 divide-y divide-gray-100">
                            {PROJECT_DETAILS.map((detail, index) => (
                                <div key={index} className="flex justify-between py-3.5 text-sm sm:text-base">
                                    <span className="font-semibold text-gray-950">{detail.label}</span>
                                    <span className="text-gray-600 text-right">{detail.value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Primary Action Callout */}
                        <div>
                            <Link
                                href="/portfolio"
                                className="inline-block rounded-md bg-lime-500 hover:bg-lime-600 active:bg-lime-700 text-white text-xs sm:text-sm font-bold tracking-wider uppercase px-8 py-3 transition shadow-xs focus:outline-hidden focus:ring-2 focus:ring-lime-500 focus:ring-offset-2"
                            >
                                View Portfolio
                            </Link>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}