"use client";

import React from 'react';
import {
    CheckCircle2,
    ShieldCheck,
    Lightbulb,
    HeartHandshake,
    Users
} from 'lucide-react';

const WHY_US_POINTS = [
    "Quality assured products",
    "Market leading prices",
    "Innovative business approach",
    "Strict quality control management",
    "Well equipped manufacturing unit",
    "Diligent team of professionals",
    "Prompt delivery of consignments."
];

const CORE_VALUES = [
    { title: "Leadership", accent: "with Integrity", icon: ShieldCheck },
    { title: "Innovative", accent: "Engineering", icon: Lightbulb },
    { title: "Focus", accent: "On Our Clients", icon: HeartHandshake },
    { title: "High Quality", accent: "Professionals", icon: Users },
];

export default function OurServices() {
    return (
        <section id="main-container" className="bg-white py-16 sm:py-24 font-sans text-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ================= Part 1: Split Content Grid ================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start border-b border-gray-100 py-14">

                    {/* Left Block: Narrative Copy Columns */}
                    <div className="lg:col-span-7 space-y-5 text-gray-600 text-base sm:text-lg leading-relaxed font-normal">
                        <h2 className="text-2xl font-light text-gray-900 tracking-tight sm:text-3xl uppercase mb-4">
                            We Are <span className="font-extrabold text-lime-500">Allied World</span>
                        </h2>
                        <p>
                            Facilitated with state-of-the-art machinery and latest technology, we, Allied,
                            have developed core competency in manufacturing pharmaceutical equipment. Incepted
                            in the year 2006, we have been able to gain tremendous reputation among our
                            customers due to the unmatched quality standards of our products &amp; services.
                        </p>
                        <p>
                            We are well known as one of the leading manufacturers, suppliers and exporters
                            catering to the needs of pharma industries. The superlative assortment offered by
                            us encompasses Punch &amp; Die Storage Cabinet, Clean Room Furniture, and more.
                            All these are fabricated in strict compliance with the set industry standards and
                            cGMP norms.
                        </p>
                        <p>
                            We have developed a robust manufacturing facility in order to meet the ever growing
                            requirements of our vast clientele. Well equipped with cutting edge technology and
                            modern set of machinery, we are able to develop a quality assured range in
                            accordance to the client specific requirement.
                        </p>
                    </div>

                    {/* Right Block: Why Us Performance List */}
                    <div className="lg:col-span-5 bg-gradient-to-br from-lime-50 to-lime-100/60 p-6 sm:p-8 rounded-2xl border border-lime-200/50 shadow-xl shadow-lime-900/30">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mb-2">
                            Why Us?
                        </h3>
                        <p className="text-sm text-gray-600 mb-6">
                            Following are some of the distinguishing factors that set us apart from other business entities in this domain:
                        </p>
                        <ul className="space-y-3.5">
                            {WHY_US_POINTS.map((point, index) => (
                                <li key={index} className="flex items-start gap-3 text-sm sm:text-base text-gray-700 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-lime-500 shrink-0 mt-0.5" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* ================= Part 2: Core Values Grid ================= */}
                <div className="mt-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {CORE_VALUES.map((value, index) => {
                            const IconComponent = value.icon;
                            return (
                                <div
                                    key={index}
                                    className="group bg-gray-50 border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-lime-200 transition-all duration-300 flex items-center gap-4"
                                >
                                    <div className="p-3 rounded-xl bg-white border border-gray-200 group-hover:border-lime-200 group-hover:bg-lime-50 transition-colors">
                                        <IconComponent className="w-6 h-6 text-lime-500" />
                                    </div>
                                    <h4 className="text-base sm:text-lg font-normal text-gray-800 leading-snug">
                                        <span className="font-extrabold text-gray-900 block group-hover:text-lime-500 transition-colors">
                                            {value.title}
                                        </span>{" "}
                                        {value.accent}
                                    </h4>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}