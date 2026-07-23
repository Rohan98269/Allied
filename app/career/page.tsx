"use client";

import React, { useState } from "react";
import {
    FaBriefcase,
    FaMapMarkerAlt,
    FaClock,
    FaSearch,
    FaCheckCircle,
    FaPaperPlane,
    FaTimes,
    FaHeart,
    FaGraduationCap,
    FaRocket,
    FaUsers
} from "react-icons/fa";

// ─── Mock Job Data ─────────────────────────────────────────────────────────

interface Job {
    id: string;
    title: string;
    department: "Engineering" | "Design" | "Sales" | "Operations";
    location: string;
    type: "Full-Time" | "Part-Time" | "Remote";
    description: string;
}

const JOB_OPENINGS: Job[] = [
    {
        id: "job-1",
        title: "Senior Mechanical Engineer",
        department: "Engineering",
        location: "Melbourne, Australia",
        type: "Full-Time",
        description: "Lead the design and development of next-generation industrial pharmaceutical machinery.",
    },
    {
        id: "job-2",
        title: "UI/UX Product Designer",
        department: "Design",
        location: "Remote",
        type: "Remote",
        description: "Create intuitive, high-converting digital experiences for our global client portal.",
    },
    {
        id: "job-3",
        title: "Technical Sales Manager",
        department: "Sales",
        location: "Sydney, Australia",
        type: "Full-Time",
        description: "Drive sales growth for cleanroom furniture and process equipment across APAC.",
    },
    {
        id: "job-4",
        title: "Quality Assurance Specialist",
        department: "Operations",
        location: "Melbourne, Australia",
        type: "Full-Time",
        description: "Ensure strict compliance with GMP standards across all our manufacturing units.",
    },
];

const PERKS = [
    {
        icon: FaRocket,
        title: "Career Growth",
        description: "Fast-track promotion paths and continuous learning opportunities.",
    },
    {
        icon: FaHeart,
        title: "Health & Wellness",
        description: "Comprehensive healthcare packages for you and your dependents.",
    },
    {
        icon: FaGraduationCap,
        title: "Learning Stipend",
        description: "Annual budget for courses, certifications, and industry conferences.",
    },
    {
        icon: FaUsers,
        title: "Inclusive Culture",
        description: "A collaborative, transparent work culture where every voice matters.",
    },
];

// ─── Main Component ────────────────────────────────────────────────────────

export default function CareerPage() {
    const [selectedDept, setSelectedDept] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

    // Form State
    const [applicant, setApplicant] = useState({
        name: "",
        email: "",
        phone: "",
        resume: null as File | null,
        message: "",
    });

    // Filter Logic
    const filteredJobs = JOB_OPENINGS.filter((job) => {
        const matchesDept = selectedDept === "All" || job.department === selectedDept;
        const matchesQuery =
            job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesDept && matchesQuery;
    });

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setSelectedJob(null);
            setApplicant({ name: "", email: "", phone: "", resume: null, message: "" });
        }, 2500);
    };

    return (
        <div className="bg-slate-50 min-h-screen">

            {/* ── 1. Hero Section ───────────────────────────────────────────────── */}
            <section className="relative bg-slate-900 text-white py-20 lg:py-28 overflow-hidden">
                <div
                    className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)]"
                    style={{ backgroundSize: "16px 16px" }}
                />
                <div className="max-w-7xl mx-auto px-4 mt-15 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-lime-500/10 text-lime-400 text-xs font-semibold tracking-wider uppercase mb-4 border border-lime-500/20">
                        We're Hiring!
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
                        Build the Future of <span className="text-lime-500">Engineering</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
                        Join a passionate team of innovators, engineers, and creators shaping high-impact solutions for industries worldwide.
                    </p>
                    <a
                        href="#openings"
                        className="inline-flex items-center gap-2 bg-lime-500 hover:bg-lime-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-lime-500/25 transition-all duration-200 active:scale-95"
                    >
                        <FaBriefcase className="w-4 h-4" />
                        <span>Explore Open Positions</span>
                    </a>
                </div>
            </section>

            {/* ── 2. Perks & Culture Section ───────────────────────────────────── */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900">Why Join Our Team?</h2>
                    <p className="text-slate-600 mt-2 text-sm sm:text-base">
                        We provide an environment where talent thrives and hard work is celebrated.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PERKS.map((perk, index) => {
                        const Icon = perk.icon;
                        return (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-lime-500/10 text-lime-600 flex items-center justify-center mb-4 group-hover:bg-lime-500 group-hover:text-white transition-colors duration-200">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{perk.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{perk.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ── 3. Open Positions Section ────────────────────────────────────── */}
            <section id="openings" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-900">Current Job Openings</h2>
                    <p className="text-slate-600 mt-2 text-sm">
                        Find the right role for your skills and career ambitions.
                    </p>
                </div>

                {/* Filter Controls */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                    {/* Department Filter Tabs */}
                    <div className="flex flex-wrap gap-2 w-full md:w-auto">
                        {["All", "Engineering", "Design", "Sales", "Operations"].map((dept) => (
                            <button
                                key={dept}
                                onClick={() => setSelectedDept(dept)}
                                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${selectedDept === dept
                                    ? "bg-lime-500 text-white shadow-md shadow-lime-500/20"
                                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                                    }`}
                            >
                                {dept}
                            </button>
                        ))}
                    </div>

                    {/* Search Box */}
                    <div className="relative w-full md:w-72">
                        <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search by role..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500/20 focus:border-lime-500 transition-all"
                        />
                    </div>
                </div>

                {/* Job Cards Listing */}
                {filteredJobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredJobs.map((job) => (
                            <div
                                key={job.id}
                                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-4 mb-3">
                                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                                            {job.department}
                                        </span>
                                        <span className="px-3 py-1 rounded-full bg-lime-50 text-lime-600 text-xs font-semibold border border-lime-200">
                                            {job.type}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{job.title}</h3>
                                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">{job.description}</p>
                                </div>

                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                                        <FaMapMarkerAlt className="w-3.5 h-3.5 text-lime-500" />
                                        <span>{job.location}</span>
                                    </div>

                                        <button
                                        onClick={() => setSelectedJob(job)}
                                        className="inline-flex items-center gap-2 bg-slate-900 hover:bg-lime-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors duration-200 active:scale-95"
                                    >
                                        <span>Apply Now</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
                        <p className="text-slate-500 text-sm">No jobs match your selected search criteria.</p>
                    </div>
                )}
            </section>

            {/* ── 4. Application Modal ─────────────────────────────────────────── */}
            {selectedJob && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">

                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedJob(null)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 rounded-lg transition-colors"
                        >
                            <FaTimes className="w-5 h-5" />
                        </button>

                        {isSubmitted ? (
                            <div className="text-center py-8">
                                <FaCheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Application Sent!</h3>
                                <p className="text-slate-600 text-sm">
                                    Thank you for applying for the <strong>{selectedJob.title}</strong> role. Our team will review your application soon.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="mb-6">
                                    <span className="text-xs font-semibold text-lime-600 uppercase tracking-wider">
                                        Apply For
                                    </span>
                                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{selectedJob.title}</h3>
                                    <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
                                        <span className="flex items-center gap-1">
                                            <FaMapMarkerAlt /> {selectedJob.location}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaClock /> {selectedJob.type}
                                        </span>
                                    </div>
                                </div>

                                <form onSubmit={handleFormSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={applicant.name}
                                            onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                                            placeholder="John Doe"
                                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={applicant.email}
                                            onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                                            placeholder="john@example.com"
                                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            value={applicant.phone}
                                            onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                                            placeholder="+61 400 000 000"
                                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                            Upload Resume (PDF / DOC)
                                        </label>
                                        <input
                                            type="file"
                                            required
                                            accept=".pdf,.doc,.docx"
                                            onChange={(e) =>
                                                setApplicant({
                                                    ...applicant,
                                                    resume: e.target.files ? e.target.files[0] : null,
                                                })
                                            }
                                            className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-lime-500/10 file:text-lime-600 hover:file:bg-lime-500 hover:file:text-white file:transition-colors file:cursor-pointer cursor-pointer"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                            Cover Note / Message
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={applicant.message}
                                            onChange={(e) => setApplicant({ ...applicant, message: e.target.value })}
                                            placeholder="Tell us briefly why you're a good fit..."
                                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all resize-none"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-3.5 px-6 rounded-xl bg-lime-500 hover:bg-lime-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-lime-500/25 transition-all duration-200 active:scale-[0.98]"
                                    >
                                        <FaPaperPlane className="w-4 h-4" />
                                        <span>Submit Application</span>
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}

        </div>
    );
}