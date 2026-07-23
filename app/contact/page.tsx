"use client";

import React, { useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import {
    FaFacebookF,
    FaTwitter,
    FaLinkedinIn,
    FaInstagram
} from "react-icons/fa";
import Link from "next/link";

// Social Links ka Array
const SOCIAL_LINKS = [
    { name: "Facebook", icon: FaFacebookF, href: "#" },
    { name: "Twitter", icon: FaTwitter, href: "#" },
    { name: "LinkedIn", icon: FaLinkedinIn, href: "#" },
    { name: "Instagram", icon: FaInstagram, href: "#" },
];


export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log("Form submitted:", formData);
    };

    return (
        <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

                    {/* 1. Quick Contact Info Card */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-lime-500 hover:shadow-md   transition-shadow ">
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">
                                Quick Contact
                            </h3>
                            <p className="text-slate-600 text-sm mb-8">
                                If you have any questions, simply use the following contact details.
                            </p>

                            <ul className="space-y-6">
                                {/* Address */}
                                <li className="flex items-start gap-4">
                                    <div className="shrink-0 w-10 h-10 rounded-xl bg-lime-500/10 text-lime-600 flex items-center justify-center">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h6 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                                            Address
                                        </h6>
                                        <p className="text-sm font-medium text-slate-800">
                                           Unit No-17, Param Industrial Estate, Naikpada, Waliv, Vasai, (East) Dist-Palghar Mumbai - 401 208, Maharashtra, India
                                        </p>
                                    </div>
                                </li>

                                {/* Email */}
                                <li className="flex items-start gap-4">
                                    <div className="shrink-0 w-10 h-10 rounded-xl bg-lime-500/10 text-lime-600 flex items-center justify-center">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h6 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                                            Email
                                        </h6>
                                        <a
                                            href="mailto:info@example.com"
                                            className="text-sm font-medium text-slate-800 hover:text-lime-600 transition-colors"
                                        >
                                            allied@alliedworld.in / allied.engg@alliedworld.in
                                        </a>
                                    </div>
                                </li>

                                {/* Phone */}
                                <li className="flex items-start gap-4">
                                    <div className="shrink-0 w-10 h-10 rounded-xl bg-lime-500/10 text-lime-600 flex items-center justify-center">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h6 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                                            Phone
                                        </h6>
                                        <a
                                            href="tel:+001234567890"
                                            className="text-sm font-medium text-slate-800 hover:text-lime-600 transition-colors"
                                        >
                                            +91 8446064301 / 7276057444
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Social Links */}
                        <div className="pt-8 mt-8 border-t border-slate-100">
                            <div className="flex items-center gap-3">
                                {SOCIAL_LINKS.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            aria-label={item.name}
                                            className="w-9 h-9 rounded-lg bg-lime-400 hover:bg-lime-500 hover:text-white text-white flex items-center justify-center transition-all duration-200"
                                        >
                                            <Icon className="w-4 h-4" />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* 2. Contact Form (No Captcha / Human Verification) */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-lime-500 hover:shadow-md transition-shadow">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">
                            Send Message Us
                        </h3>
                        <p className="text-slate-600 text-sm mb-6">
                            Fill out the form below and we will get back to you shortly.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all text-sm text-slate-800"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all text-sm text-slate-800"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                    Your Message
                                </label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all text-sm text-slate-800 resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 px-6 rounded-xl bg-lime-500 hover:bg-lime-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-lime-500/25 transition-all duration-200 active:scale-[0.98]"
                            >
                                <Send className="w-4 h-4" />
                                <span>Send Message</span>
                            </button>
                        </form>
                    </div>

                    {/* 3. Google Maps Embed */}
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lime-500 hover:shadow-md transition-shadow min-h-[350px] lg:min-h-full">
                        <iframe
                            src="https://www.google.com/maps?q=Unit%20No-17,%20Param%20Industrial%20Estate,%20Naikpada,%20Waliv,%20Vasai%20East,%20Palghar%20401208&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            title="Location Map"
                            className="w-full h-full min-h-[350px]"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}