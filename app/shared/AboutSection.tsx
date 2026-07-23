"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react'; // Or your preferred icon pack
import Image from 'next/image';

export default function AboutSection() {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.25,
            }
        );

        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="bg-white py-14 lg:py-20 overflow-hidden border">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* ================= Left Image Wrapper ================= */}
                    {/* Added 'group' to the parent container to control the hover animation */}
                    <div
                        className={`relative group cursor-pointer max-w-[540px] mx-auto lg:max-w-none w-full ${visible ? 'wow fadeInLeft will-animate' : 'opacity-0'}`}
                        style={visible ? { animationDuration: '2s', animationDelay: '0.3s' } : undefined}
                    >

                        {/* Decorative Yellow Border (Moves further right/up on hover) */}
                        <div className="absolute top-6 right-[-24px] w-full h-full border-[16px] border-lime-400 rounded-sm z-0 transition-all duration-300 ease-out opacity-0 group-hover:opacity-100 group-hover:translate-x-3 group-hover:-translate-y-3"></div>

                        {/* Image Container */}
                        <div className="relative h-[400px] sm:h-[480px] lg:h-[550px] overflow-hidden shadow-md z-10 transition-transform duration-500 ease-out group-hover:scale-[1.01]">
                            <Image
                                src="/whowe.png"
                                alt="Construction Engineer"
                                fill
                                priority
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* ================= Right Content ================= */}
                    <div
                        className={`flex flex-col justify-center ${visible ? 'wow fadeInRight will-animate' : 'opacity-0'}`}
                        style={visible ? { animationDuration: '2s', animationDelay: '0.6s' } : undefined}
                    >

                        {/* Experience Box (Updated to match the image: crisp square layout, border-left variation) */}
                        <div className="flex items-center gap-5 mb-8 max-w-xs">
                            <div className="border-[6px] border-lime-400 px-5 py-3 min-w-[100px] text-center">
                                <span className="text-5xl font-bold tracking-tight text-gray-900 block leading-none">
                                    22
                                </span>
                            </div>
                            <div className="uppercase text-xs tracking-wider text-gray-900 font-bold space-y-0.5 leading-tight">
                                <p>Years</p>
                                <p>Experience</p>
                                <p>Working</p>
                            </div>
                        </div>

                        {/* Main Heading */}
                        <h2 className="text-3xl lg:text-3xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
                            Facilitated with state-of-the-art machinery<br /> and latest technology,
                        </h2>

                        {/* Description Paragraph */}
                        <p className="text-gray-500 text-sm lg:text-base leading-relaxed mb-8 max-w-xl">
                            we, Allied, have developed core competency in manufacturing pharmaceutical equipment. Incepted in the year 2006, we have been able to gain tremendous reputation among our customers due to the unmatched quality standards of our products & services. We are well known as one of the leading manufacturers, suppliers and exporters catering to the needs of pharma industries The superlative assortment offered by us encompasses Punch & Die Storage Cabinet, Clean Room Furniture, and more. All these are fabricated in strict compliance with the set industry standards and cGMPS norms.
                        </p>

                        {/* Interactive Action Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/portfolio"
                                className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 px-7 py-3.5 text-white font-bold text-sm tracking-wide shadow-sm transition duration-300 rounded-xs"
                            >
                                View Portfolio
                                <ArrowRight size={16} />
                            </Link>

                            <Link
                                href="/about"
                                className="inline-flex items-center px-7 py-3.5 bg-gray-950 hover:bg-black text-white font-bold text-sm tracking-wide shadow-sm transition duration-300 rounded-xs"
                            >
                                About Us
                            </Link>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}