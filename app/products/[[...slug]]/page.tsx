"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
    FaCheckCircle,
    FaFileAlt,
    FaPaperPlane,
    FaInfoCircle,
    FaDraftingCompass,
    FaImages,
} from "react-icons/fa";

// ─── Interfaces for Complex Product Data Structure ──────────────────────────

interface GeneralSpec {
    label: string;
    value: string;
}

interface SpecTableRow {
    drawers: number;
    image: string;
    toolingTypes?: { B: string; D: string };
    models: string[];
}

interface SpecTable {
    type: string;
    note: string;
    setOptions: string[];
    rows: SpecTableRow[];
}

interface ProductTechnicalData {
    generalSpecs?: GeneralSpec[];
    tables?: SpecTable[];
}

interface OverviewSection {
    title: string;
    subtitle?: string;
    paragraphs: string[];
    features?: string[];
}

interface OverviewContent {
    description?: string[];
    features?: string[];
    sections?: OverviewSection[];
}

interface GalleryItem {
    src: string;
    title: string;
    category: string;
}

// Updated main product interface flexible enough for simple and complex products
interface Product {
    id: string;
    slug: string;
    name: string;
    image: string;
    overview: OverviewContent;
    layout?: string[];
    gallery?: string[];
    galleryItems?: GalleryItem[];
    technicalData: GeneralSpec[] | ProductTechnicalData;
}

// ─── Products Data Structure ───────────────────────────────────────────────

const PRODUCTS_DATA: Product[] = [
    {
        id: "1",
        slug: "punch-die-storage-cabinet",
        name: "Punch & Die Storage Cabinet (PDC)",
        image: "/product1.png",
        overview: {
            description: [
                "Punches & Dies are considered to be the heart of Tableting. Tooling must be stored carefully to prevent corrosion.",
                "Among several storage methods available, storing tooling in Cabinets is most preferred. ALLIED is a leader in manufacturing precision-engineered Tablet compressed Tool Storage Systems.",
                "We offer a customized range of Non-Standard Punch & Die Cabinets for Kilians, Cadmac, ZP, Manesty, Korsh, KIKUSI, and Ronchi Tooling.",
            ],
            features: [
                "Durability & High Strength",
                "Dimensional Accuracy",
                "Smooth & Noiseless Sliding Doors",
                "Compact and Sturdy Design (Saves Floor Space)",
                "Central Locking Mechanism Provided",
                "Corrosion Resistant SS304/SS316 Build",
            ],
        },
        layout: [
            "/punch-layout1.jpg",
            "/punch-layout2.jpg",
            "/punch-layout3.jpg",
            
        ],
        gallery: [
            "/punch-gallery1.jpg",
            "/punch-gallery2.jpg",
            "/punch-gallery3.jpg",
            "/punch-gallery4.jpg",
            "/punch-gallery1.jpg",
            "/punch-gallery2.jpg",
        ],
        technicalData: {
            generalSpecs: [
                { label: "Material of Construction (MOC)", value: "SS 304 / SS 316 / SS 316L Grade" },
                { label: "Finish", value: "Smooth 180 Grit Matt Polished" },
                { label: "Drawer Capacity", value: "Up to 50 Sets per Cabinet" },
                { label: "Locking System", value: "Centralized Key Lock & Safety Latch" },
            ],
            tables: [
                {
                    type: "Vertical Model",
                    note: "Sets In Each Drawer ( Includes 1 Upper Punch Tray, 1 Lower Punch tray & 1 Die Tray )",
                    setOptions: ["30 Sets", "40 Sets", "45 Sets", "50 Sets", "55 Sets", "60 Sets", "65 Sets", "66 Sets", "72 Sets", "78 Sets"],
                    rows: [
                        { drawers: 3, image: "", models: ["V303", "V403", "V453", "V503", "V553", "V603", "V653", "V663", "V723", "V763"] },
                        { drawers: 4, image: "", models: ["V304", "V404", "V454", "V504", "V554", "V604", "V654", "V664", "V724", "V764"] },
                        { drawers: 5, image: "/t1.png", models: ["V305", "V405", "V455", "V505", "V555", "V605", "V655", "V665", "V725", "V765"] },
                        { drawers: 10, image: "/t2.png", models: ["V3010", "V4010", "V4510", "V5010", "V5510", "V6010", "V6510", "V6610", "V7210", "V7610"] },
                        { drawers: 12, image: "/t3.png", models: ["V3012", "V4012", "V4512", "V5012", "V5512", "V6012", "V6512", "V6612", "V7212", "V7612"] },
                        { drawers: 14, image: "/t4.png", models: ["V3014", "V4014", "V4514", "V5014", "V5514", "V6014", "V6514", "V6614", "V7214", "V7614"] },
                        { drawers: 15, image: "/t5.png", models: ["V3015", "V4015", "V4515", "V5015", "V5515", "V6015", "V6515", "V6615", "V7215", "V7615"] },
                        { drawers: 16, image: "", models: ["V3016", "V4016", "V4516", "V5016", "V5516", "V6016", "V6516", "V6616", "V7216", "V7616"] },
                        { drawers: 18, image: "/t6.png", models: ["V3018", "V4018", "V4518", "V5018", "V5518", "V6018", "V6518", "V6618", "V7218", "V7618"] },
                        { drawers: 20, image: "", models: ["V3020", "V4020", "V4520", "V5020", "V5520", "V6020", "V6520", "V6620", "V7220", "V7620"] },
                        { drawers: 24, image: "/t7.png", models: ["V3024", "V4024", "V4524", "V5024", "V5524", "V6024", "V6524", "V6624", "V7224", "V7624"] },
                        { drawers: 28, image: "/t8.png", models: ["V3028", "V4028", "V4528", "V5028", "V5528", "V6028", "V6528", "V6628", "V7228", "V7628"] },
                        { drawers: 30, image: "/t9.png", models: ["V3030", "V4030", "V4530", "V5030", "V5530", "V6030", "V6530", "V6630", "V7230", "V7630"] },
                        { drawers: 35, image: "/t10.png", models: ["V3035", "V4035", "V4535", "V5035", "V5535", "V6035", "V6535", "V6635", "V7235", "V7635"] },
                        { drawers: 36, image: "", models: ["V3036", "V4036", "V4536", "V5036", "V5536", "V6036", "V6536", "V6636", "V7236", "V7636"] },
                    ],
                },
                {
                    type: "Horizontal Model",
                    note: "Sets In Each Drawer ( Includes 1 Upper Punch Tray, 1 Lower Punch tray & 1 Die Tray )",
                    setOptions: ["20 Sets", "36 Sets", "40 Sets", "72 Sets", "78 Sets"],
                    rows: [
                        { drawers: 6, image: "/t11.png", models: ["H206", "H366", "H406", "H726", "H786"] },
                        { drawers: 10, image: "", models: ["H2010", "H3610", "H4010", "H7210", "H7810"] },
                        { drawers: 12, image: "/t12.png", models: ["H2012", "H3612", "H4012", "H7212", "H7812"] },
                        { drawers: 15, image: "/t13.png", models: ["H2015", "H3615", "H4015", "H7215", "H7815"] },
                        { drawers: 19, image: "/t14.png", models: ["H2019", "H3619", "H4019", "H7219", "H7819"] },
                    ],
                },
            ],
        },
    },
    {
        id: "2",
        slug: "material-handling-pallets",
        name: "Material Handling Equipments & Systems",
        image: "/product2.png",
        overview: {
            description: [
                "Allied offers top-notch quality of Material Handling equipments like Pallet Trucks, Electric Stackers, Scissor-type Pallet Trucks, Scissor Platform Lift, etc. And Material Handling Systems like Conveyors, Incline Conveyors, Turntables, 90 deg Conveyors, SS Slat Conveyors, etc. specifically manufactured in SS304 grade to fulfill and comply with the needs of the Pharmaceutical Industry.",
            ],
            features: [
                "Heavy-duty load bearing capacity",
                "Seamless welding for easy cleaning",
                "Chemical and rust-resistant",
            ],
        },
        technicalData: [],
    },
    {
        id: "3",
        slug: "punch-inspection-kits",
        name: "Punch Inspection Kits",
        image: "/product3.png",
        overview: {
            description: [
                "Tablet compression tooling which is vital element of tablet compression machines, ensures that the end product (tablets) conform to designed dimensions, tolerances and finish.",
                "For entry point inspection of tooling and also monitoring deviations in their dimensions during exploitation, ALLIED offers INSPECTION KIT for checking critical dimensions of dies and punches. Proper checking of tooling ensures minimum down time of tablet compression machines as well as prevents accidental damages due to usage of tooling which are either non standard or not within prescribed limits of tolerances. Provided in two models – Standard Polishing Kit & Polishing Kit with Extra Items.",
            ],
            features: [
                "High-accuracy gauges",
                "Portable protective carrying case",
            ],
        },
        technicalData: [
            { label: "Note", value: "Technical Data Coming Soon" },
        ],
    },
    {
        id: "4",
        slug: "punch-polishing-kits",
        name: "Punch Polishing Kits",
        image: "/product4.png",
        overview: {
            description: [
                "Tablet compression tooling which is vital element of Tablet compression machines, ensures that the end product (Tablets) conform to designed dimensions, tolerances and finish.",
                "For entry point inspection of tooling and also monitoring deviations in their dimensions during exploitation, ALLIED offers Polishing KIT for cleaning dies and punches. Provided in two models – Standard Polishing Kit & Polishing Kit with Extra Items.",
            ],
            features: [
                "Extends tooling life",
                "Prevents sticking and capping during tableting",
            ],
        },
        technicalData: [
            { label: "Note", value: "Technical Data Coming Soon" },
        ],
    },
    {
        id: "5",
        slug: "clean-room-furniture",
        name: "Clean Room Furniture",
        image: "/product5.png",
        overview: {
            sections: [
                {
                    title: "Lockers",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied industries have been manufacturing a wide range of SS Staff Locker under expert guidance to meet every client requirement with customized solutions.",
                        "These lockers are designed with uniform partitions and a lock system to keep various items secure.",
                        "Built from international-quality stainless steel, they offer strong, long-lasting performance at a cost-effective price.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit matt polished surface.",
                        "Separate lockers with air ventilation and durable design.",
                        "Handles, locks, and magnets are standard.",
                        "Available in various sizes as per customer application.",
                    ],
                },
                {
                    title: "SS Garment Hanging Cabinet",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied manufactures and supplies SS Garment Hanging Cabinets to help staff hang and protect uniforms securely.",
                        "These cabinets improve workflow, maintain uniformity, and protect garments from dust and contamination.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "One vertical partition with top pipe for hanging aprons or coats.",
                        "Standard SS 304 handles, locks, and magnets.",
                    ],
                },
                {
                    title: "SS Shoe Rack Cabinet",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied manufactures SS Shoe Rack Cabinets to support proper footwear storage and facility organization.",
                        "These cabinets are available in different capacities and sizes to meet various customer requirements.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit matt polished surface.",
                        "Round pipe fixed shelves as required by the customer.",
                        "Doors with stiffener and standard S.S.304 hardware.",
                        "Heavy base support at the bottom.",
                    ],
                },
                {
                    title: "SS Bench",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied offers SS Seating Benches valued for space-saving comfort and rugged performance.",
                        "These benches are suitable for hospitals, malls, hotels, and other facilities needing durable seating.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Full stiffener support at top and bottom.",
                    ],
                },
                {
                    title: "SS Chair",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied Industries supplies durable SS Fixed Chairs made from high-grade stainless steel.",
                        "These chairs deliver long-lasting strength and dependable use in industrial settings.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit matt polished surface.",
                        "Fixed seating top with back support.",
                        "Nylon bullet lugs on legs.",
                    ],
                },
                {
                    title: "SS Apron Lockers",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied manufactures premium SS Apron Lockers with custom partitions and ventilation.",
                        "These lockers secure staff items and support cleanroom storage workflows.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit matt polished surface.",
                        "Separate garment vertical hanging compartment with air ventilation.",
                        "Standard SS 304 handles, locks, and magnets.",
                    ],
                },
                {
                    title: "SS Cross Over Bench",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied’s SS Cross Over Bench combines seating and shoe storage in one compact solution.",
                        "Its dual function saves space and keeps footwear organized for staff use.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Shoe storage racks on the front and back sides.",
                        "Fully covered by S.S.304 sheet.",
                    ],
                },
                {
                    title: "SS Garment Storage Cabinet",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied manufactures SS Garment Storage Cabinets for secure garment and apron storage.",
                        "These cabinets are available in multiple sizes and capacities to match customer needs.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Two partitions with multiple shelves for apron storage.",
                        "Optional glass or SS 304 doors.",
                        "Standard SS 304 handles, locks, and magnets.",
                        "Attractive design with high durability.",
                    ],
                },
                {
                    title: "SS Fix Stool",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied offers SS Fix Stools with square tops and sturdy supporting legs.",
                        "These stools are designed for reliable use in small and medium-scale industries.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Square fixed top with strong supports.",
                        "Lightweight, durable design.",
                        "Nylon bullet lugs on legs.",
                    ],
                },
                {
                    title: "SS Storage Rack",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied supplies SS Storage Racks made from premium materials for dependable storage solutions.",
                        "These racks are designed to meet international quality standards and customer needs.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Custom shelf options as per customer requirements.",
                        "Full bottom support ribs under shelves.",
                        "Nylon bullet lugs on legs.",
                    ],
                },
                {
                    title: "SS Dustbin",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied offers SS Dustbins in varied sizes with robust stainless steel construction.",
                        "These dustbins are suitable for commercial and residential applications with a hygienic design.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Foot-operated lid opening.",
                        "Fully stainless steel construction.",
                    ],
                },
                {
                    title: "SS Mopping Trolley",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied manufactures SS Mopping Trolleys for industrial cleaning and material transport.",
                        "These trolleys are built from high-quality steel for reliable long-term service.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "One squeezer system with three 15-liter buckets.",
                        "High-quality PU castor wheels with SS brackets for heavy loads.",
                        "Attractive, durable design.",
                    ],
                },
                {
                    title: "SS Platform Trolley and Many More",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Allied manufactures SS Platform Trolleys for moving heavy and bulky loads in industrial settings.",
                        "These trolleys are engineered for strength, stability, and efficient material handling.",
                    ],
                    features: [
                        "MOC: S.S.304 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Easy handling of large loads and packed items.",
                        "High-quality PU castor wheels with SS brackets.",
                        "Attractive, durable construction.",
                    ],
                },
            ],
        },
        technicalData: [
            { label: "Note", value: "Technical Data Coming Soon" },
        ],
        galleryItems: [
            { src: "/incline-conveyor-2.jpg", title: "Incline Conveyor", category: "conveyor" },
            { src: "/incline-conveyor-1.jpg", title: "Incline Conveyor", category: "conveyor" },
            { src: "/conveyor.jpg", title: "Conveyor", category: "conveyor" },
            { src: "/long-conveyor.jpg", title: "Long Conveyor", category: "conveyor" },
            { src: "/s-type-cob-with-1-shelf.jpg", title: "S-Type COB with 1 Shelf", category: "crossover-bench" },
            { src: "/s-type-cob-with-2-shelves.jpg", title: "S-Type COB with 2 Shelves", category: "crossover-bench" },
            { src: "/appron-cabinet.jpg", title: "Appron Cabinet", category: "cupboards" },
            { src: "/locker.jpg", title: "Locker", category: "cupboards" },
            { src: "/ampoule-wire-boxes.jpg", title: "Ampoule Wire Boxes", category: "miscellaneos" },
            { src: "/dustbin-square.jpg", title: "Dustbin Square", category: "miscellaneos" },
            { src: "/chair.jpg", title: "Chair", category: "racks-ladders" },
            { src: "/fixed-stool.jpg", title: "Fixed Stool", category: "racks-ladders" },
            { src: "/single-sink-table.jpg", title: "Single Sink Table", category: "sink-table" },
            { src: "/wash-basin.jpg", title: "Wash Basin", category: "sink-table" },
            { src: "/air-tight-containers.jpg", title: "Containers with Trailers", category: "stirrer-containers" },
            { src: "/pressure-vessels.jpg", title: "Pressure Vessels", category: "stirrer-containers" },
            { src: "/cage-trolley-1.jpg", title: "Cage Trolley", category: "trolleys" },
            { src: "/platform-trolley.jpg", title: "Platform Trolley", category: "trolleys" },
            { src: "/bench.jpg", title: "Bench", category: "work-tables-benches" },
            { src: "/computer-table.jpg", title: "Computer Table", category: "work-tables-benches" },
        ],
    },
    {
        id: "6",
        slug: "process-machinery-equipments",
        name: "Process Machinery and Equipments",
        image: "/product1.png",
        overview: {
            description: [
                "Allied offers a superlative range of process machinery and equipments which are accustomed in the Granulation Plants, Sterile Plants, Oral Solid Dosage Plants, etc. of the Pharmaceutical Industry.",
            ],
            sections: [
                {
                    title: "SS Storage Vessel",
                    subtitle: "Product Description",
                    paragraphs: [
                        "Our organization is engaged in manufacturing and exporting a variety of SS Storage Vessels for our valuable clients. We use the best raw materials sourced from reliable vendors to design and develop storage vessels per client specifications.",
                        "These products feature a tough body and user-friendly design. They can be used in various industrial applications and are dimensionally accurate, low-maintenance, and offered at affordable rates.",
                    ],
                    features: [
                        "MOC: S.S.304 / S.S.316 with laboratory tested finish.",
                        "Smooth 180 grit mirror polished surface.",
                        "Available sizes: 100, 200, 300, 500, 1000, and 2000 liters.",
                        "SS 304 PU castor wheels, heavy-duty SS handles, and ball valve outlet.",
                    ],
                },
            ],
        },
        technicalData: [],
    },
];

export default function ProductsPage() {
    const [activeProduct, setActiveProduct] = useState<Product>(PRODUCTS_DATA[0]);
    const [activeTab, setActiveTab] = useState<string>("overview");
    const [galleryFilter, setGalleryFilter] = useState<string>("all");

    const [enquiry, setEnquiry] = useState({ name: "", email: "", phone: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleEnquirySubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    const hasGallery =
        (activeProduct.gallery && activeProduct.gallery.length > 0) ||
        (activeProduct.galleryItems && activeProduct.galleryItems.length > 0);

    const hasTechnicalData = Array.isArray(activeProduct.technicalData)
        ? activeProduct.technicalData.length > 0
        : Boolean(
            activeProduct.technicalData.generalSpecs?.length ||
            activeProduct.technicalData.tables?.length
        );

    const availableTabs = [
        { id: "overview", label: "Overview", icon: FaInfoCircle },
        ...(activeProduct.layout && activeProduct.layout.length > 0
            ? [{ id: "layout", label: "Layouts", icon: FaDraftingCompass }]
            : []),
        ...(hasGallery
            ? [{ id: "gallery", label: "Gallery", icon: FaImages }]
            : []),
        ...(hasTechnicalData ? [{ id: "technical", label: "Technical Data", icon: FaFileAlt }] : []),
        { id: "enquiry", label: "Enquiry Form", icon: FaPaperPlane },
    ];

    return (
        <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto mt-20">

                {/* Page Title */}
                <div className="mb-5 border-b border-slate-200 pb-3">
                    <h1 className="text-3xl font-extrabold text-slate-900">
                        Our <span className="text-lime-500">Products</span>
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Explore our cGMP-compliant precision equipment and cleanroom solutions.
                    </p>
                </div>

                {/* Main Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Sidebar */}
                    <div className="lg:col-span-4 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 sticky top-24">
                        <div className="mb-6">
                            <h3 className="text-2xl font-black tracking-tight text-slate-900">
                                PRODUCT <span className="font-semibold text-slate-600">CATEGORIES</span>
                            </h3>
                            <div className="mt-3 flex items-center gap-2">
                                <span className="h-1.5 w-12 rounded-full bg-lime-500" />
                                <span className="h-1.5 w-6 rounded-full bg-lime-500" />
                            </div>
                        </div>
                        <nav className="divide-y divide-slate-200">
                            {PRODUCTS_DATA.map((item) => {
                                const isActive = activeProduct.id === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => {
                                            setActiveProduct(item);
                                            setActiveTab("overview");
                                        }}
                                        className={`w-full py-4 text-left transition duration-200 ${isActive
                                            ? "text-lime-700 font-semibold bg-lime-50"
                                            : "text-slate-700 hover:text-lime-600"
                                            }`}>
                                        <span className="block text-base leading-6">
                                            {item.name}
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100">

                        {/* Header */}
                        <div className="mb-6 border-b border-slate-100 pb-3">
                            <span className="text-xs font-semibold text-lime-600 uppercase tracking-wider">
                                Category
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-0.5">
                                {activeProduct.name}
                            </h2>
                        </div>

                        {/* Featured Image Display */}
                        <div className="relative w-full h-64 sm:h-80 bg-slate-50 rounded-xl overflow-hidden border border-slate-100 mb-8 flex items-center justify-center p-4 group">
                            <div className="relative w-full h-full">
                                <Image
                                    src={activeProduct.image}
                                    alt={activeProduct.name}
                                    fill
                                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Sub-Navigation Tabs */}
                        <div className="flex border-b border-slate-200 mb-6 gap-2 sm:gap-6 overflow-x-auto">
                            {availableTabs.map((tab) => {
                                const Icon = tab.icon;
                                const isTabActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 pb-3 pt-1 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${isTabActive
                                            ? "border-lime-500 text-lime-600"
                                            : "border-transparent text-slate-500 hover:text-slate-800"
                                            }`}
                                    >
                                        <Icon className="w-3.5 h-3.5" />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* TAB CONTENT SWITCHER */}

                        {/* 1. OVERVIEW TAB */}
                        {activeTab === "overview" && (
                            <div className="space-y-6 animate-fade-in">
                                {activeProduct.overview.description?.length ? (
                                    <div className="space-y-3">
                                        {activeProduct.overview.description.map((paragraph, idx) => (
                                            <p key={idx} className="text-slate-600 text-sm leading-relaxed">
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                ) : null}

                                {activeProduct.overview.sections?.length ? (
                                    <div className="space-y-6 ">
                                        {activeProduct.overview.sections.map((section, idx) => (
                                            <div key={idx} className="space-y-3 border-b border-slate-800 pb-4 last:border-b-0 last:pb-0">
                                                <h3 className="text-xl font-semibold text-slate-900">{section.title}</h3>
                                                {section.subtitle ? (
                                                    <h5 className="text-sm font-semibold text-lime-600">
                                                        {section.subtitle}
                                                    </h5>
                                                ) : null}
                                                {section.paragraphs.map((paragraph, pidx) => (
                                                    <p key={pidx} className="text-slate-600 text-sm leading-relaxed">
                                                        {paragraph}
                                                    </p>
                                                ))}

                                                {section.features?.length ? (
                                                    <div>
                                                        <h4 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">
                                                            Features
                                                        </h4>
                                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                                            {section.features.map((feature, fidx) => (
                                                                <li
                                                                    key={fidx}
                                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                                                                >
                                                                    <FaCheckCircle className="w-4 h-4 text-lime-500 flex-shrink-0 mt-0.5" />
                                                                    <span>{feature}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ) : null}
                                            </div>
                                        ))}
                                    </div>
                                ) : null}

                                {activeProduct.overview.features?.length ? (
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">
                                            Key Features & Highlights
                                        </h4>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                            {activeProduct.overview.features.map((feature, idx) => (
                                                <li
                                                    key={idx}
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                                                >
                                                    <FaCheckCircle className="w-4 h-4 text-lime-500 flex-shrink-0 mt-0.5" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : null}
                            </div>
                        )}

                        {/* 2. LAYOUT TAB */}
                        {activeTab === "layout" && activeProduct.layout && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 animate-fade-in">
                                {activeProduct.layout.map((imgSrc, idx) => (
                                    <div key={idx} className="relative h-48 bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                                        <Image
                                            src={imgSrc}
                                            alt={`${activeProduct.name} layout ${idx + 1}`}
                                            fill
                                            className="object-contain p-2"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* 3. GALLERY TAB */}
                        {activeTab === "gallery" && hasGallery && (
                            <div className="animate-fade-in space-y-6">
                                {activeProduct.galleryItems ? (
                                    <>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {[
                                                { key: "all", label: "All" },
                                                { key: "conveyor", label: "Conveyor" },
                                                { key: "crossover-bench", label: "Crossover Bench" },
                                                { key: "cupboards", label: "Cupboards" },
                                                { key: "racks-ladders", label: "Racks, Ladders, Chairs, Stools" },
                                                { key: "sink-table", label: "Sink Table" },
                                                { key: "stirrer-containers", label: "Stirrer, Containers, Pressure Vessels, Storage Tanks" },
                                                { key: "trolleys", label: "Trolleys" },
                                                { key: "work-tables-benches", label: "Work Tables, Work Benches" },
                                                { key: "miscellaneos", label: "Miscellaneous" },
                                            ].map((category) => (
                                                <button
                                                    key={category.key}
                                                    type="button"
                                                    onClick={() => setGalleryFilter(category.key)}
                                                    className={`gallery-btn px-3 py-2 rounded-full text-xs font-semibold transition ${galleryFilter === category.key ? "bg-lime-500 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                                                >
                                                    {category.label}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {activeProduct.galleryItems
                                                .filter((item) => galleryFilter === "all" || item.category === galleryFilter)
                                                .map((item, idx) => (
                                                    <div key={idx} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                                                        <div className="relative h-56">
                                                            <Image src={item.src} alt={item.title} fill className="object-cover" />
                                                        </div>
                                                        <div className="p-3">
                                                            <h5 className="text-sm font-semibold text-slate-900">{item.title}</h5>
                                                            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500 mt-1">{item.category.replace(/-/g, " ")}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    </>
                                ) : (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                        {(activeProduct.gallery ?? []).map((imgSrc, idx) => (
                                            <div key={idx} className="relative h-48 bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                                                <Image
                                                    src={imgSrc}
                                                    alt={`${activeProduct.name} gallery image ${idx + 1}`}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* 4. TECHNICAL DATA TAB */}
                        {activeTab === "technical" && (
                            <div className="space-y-6 animate-fade-in">
                                {/* Check if dataset is standard array or complex object */}
                                {Array.isArray(activeProduct.technicalData) ? (
                                    /* Standard Simple Technical Specs Table */
                                    <div className="overflow-hidden border border-slate-200 rounded-xl">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase">
                                                <tr>
                                                    <th className="px-4 py-3">Specification</th>
                                                    <th className="px-4 py-3">Details</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {activeProduct.technicalData.map((item, idx) => (
                                                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                                        <td className="px-4 py-3 font-semibold text-slate-800 text-xs sm:text-sm">
                                                            {item.label}
                                                        </td>
                                                        <td className="px-4 py-3 text-slate-600 text-xs sm:text-sm">
                                                            {item.value}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    /* Complex Product Data Rendering (General Specs + Custom Model Tables) */
                                    <div className="space-y-8">
                                        {/* General Specs Section */}
                                        {activeProduct.technicalData.generalSpecs && (
                                            <div className="overflow-hidden border border-slate-200 rounded-xl">
                                                <table className="w-full text-left text-sm">
                                                    <tbody className="divide-y divide-slate-100">
                                                        {activeProduct.technicalData.generalSpecs.map((item, idx) => (
                                                            <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                                                <td className="px-4 py-3 font-semibold text-slate-800 text-xs sm:text-sm bg-slate-50 w-1/3">
                                                                    {item.label}
                                                                </td>
                                                                <td className="px-4 py-3 text-slate-600 text-xs sm:text-sm">
                                                                    {item.value}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}

                                        {/* Technical Model Tables */}
                                        {activeProduct.technicalData.tables?.map((table, tIdx) => (
                                            <div key={tIdx} className="space-y-2">
                                                <h4 className="font-bold text-slate-900 text-base">{table.type}</h4>
                                                <p className="text-xs text-slate-500 italic mb-2">{table.note}</p>

                                                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                                                    <table className="w-full text-center text-xs border-collapse">
                                                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                                                            <tr>
                                                                <th className="p-2 border-r border-slate-200">No. Of Drawers</th>
                                                                <th className="p-2 border-r border-slate-200">Front View</th>
                                                                <th className="p-2 border-r border-slate-200">Tooling</th>
                                                                {table.setOptions.map((opt, oIdx) => (
                                                                    <th key={oIdx} className="p-2 border-r border-slate-200 last:border-r-0">
                                                                        {opt}
                                                                    </th>
                                                                ))}
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-slate-200 text-slate-600">
                                                            {table.rows.map((row, rIdx) => (
                                                                <React.Fragment key={rIdx}>
                                                                    <tr>
                                                                        <td rowSpan={2} className="p-2 font-semibold border-r border-slate-200 bg-slate-50">
                                                                            {row.drawers}
                                                                        </td>
                                                                        <td rowSpan={2} className="p-2 border-r border-slate-200 bg-slate-50">
                                                                            {row.image ? (
                                                                                <div className="relative h-10 w-12 mx-auto">
                                                                                    <Image src={row.image} alt="Drawer Layout" fill className="object-contain" />
                                                                                </div>
                                                                            ) : (
                                                                                <span className="text-slate-300">-</span>
                                                                            )}
                                                                        </td>
                                                                        <td className="p-1.5 font-bold border-r border-b border-slate-200 bg-lime-50/50 text-lime-700">
                                                                            B
                                                                        </td>
                                                                        {row.models.map((model, mIdx) => (
                                                                            <td key={mIdx} rowSpan={2} className="p-2 border-r border-slate-200 last:border-r-0 align-middle">
                                                                                {model}
                                                                            </td>
                                                                        ))}
                                                                    </tr>
                                                                    <tr>
                                                                        <td className="p-1.5 font-bold border-r border-slate-200 bg-blue-50/50 text-blue-700">
                                                                            D
                                                                        </td>
                                                                    </tr>
                                                                </React.Fragment>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* 5. ENQUIRY FORM TAB */}
                        {activeTab === "enquiry" && (
                            <div className="animate-fade-in">
                                {submitted ? (
                                    <div className="text-center py-8 bg-emerald-50 rounded-xl border border-emerald-200">
                                        <FaCheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                                        <h4 className="text-lg font-bold text-emerald-900">Enquiry Sent!</h4>
                                        <p className="text-xs text-emerald-700 mt-1">
                                            Our technical team will send a product quote shortly.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleEnquirySubmit} className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                                    Full Name
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={enquiry.name}
                                                    onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                                                    placeholder="Your Name"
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
                                                    value={enquiry.email}
                                                    onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                                                    placeholder="your@email.com"
                                                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">
                                                Message / Specification Request
                                            </label>
                                            <textarea
                                                rows={3}
                                                required
                                                value={enquiry.message}
                                                onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                                                placeholder={`Inquiring about ${activeProduct.name}...`}
                                                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:bg-white focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20 outline-none transition-all resize-none"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full sm:w-auto py-3 px-6 rounded-xl bg-lime-500 hover:bg-lime-600 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-lime-500/25 transition-all active:scale-95"
                                        >
                                            <FaPaperPlane className="w-3.5 h-3.5" />
                                            <span>Submit Product Enquiry</span>
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}

                    </div>
                </div>

            </div>
        </div>
    );
}