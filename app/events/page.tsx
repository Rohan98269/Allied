'use client';

import { useState } from 'react';
import Image from 'next/image';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

interface GalleryImage {
    thumbnail: string;
    fullSize: string;
    alt: string;
}

interface Exhibition {
    id: string;
    title: string;
    images: GalleryImage[];
}

// Structured mock data extracted from your HTML
const exhibitionData: Exhibition[] = [
    {
        id: 'pmec-2016',
        title: 'P-Mec 2016 exhibition',
        images: [
            {
                thumbnail: '/event1.png',
                fullSize: '/event1.png',
                alt: 'P-Mec 2016 photo 1',
            },
            {
                thumbnail: '/event2.png',
                fullSize: '/event2.png',
                alt: 'P-Mec 2016 photo 2',
            },
            {
                thumbnail: '/event3.png',
                fullSize: '/event3.png',
                alt: 'P-Mec 2016 photo 3',
            },
            {
                thumbnail: '/event1.png',
                fullSize: '/event1.png',
                alt: 'P-Mec 2016 photo 4',
            },
        ],
    },
    {
        id: 'pharma-pro-pack-2017',
        title: 'Pharma Pro Pack 2017 exhibition',
        images: [
            {
                thumbnail: '/event2.png',
                fullSize: '/event2.png',
                alt: 'Pharma Pro Pack 2017 photo 1',
            },
            {
                thumbnail: '/event3.png',
                fullSize: '/event3.png',
                alt: 'Pharma Pro Pack 2017 photo 2',
            },
            {
                thumbnail: '/event1.png',
                fullSize: '/event1.png',
                alt: 'Pharma Pro Pack 2017 photo 3',
            },
        ],
    },
];

export default function Events() {
    const [activeGallery, setActiveGallery] = useState<GalleryImage[] | null>(null);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const openLightbox = (images: GalleryImage[], index: number) => {
        setActiveGallery(images);
        setLightboxIndex(index);
    };

    return (
        <section id="main-container" className="py-12 bg-gradient-to-bl from-lime-100 to-lime-200">
            <div className="container max-w-7xl mx-auto px-4 mt-20">
                <div className="flex flex-col gap-10">
                    {exhibitionData.map((event) => (
                        <div key={event.id} className="bg-lime-50 p-6 rounded-lg shadow-md">
                            <h3 className="text-2xl font-bold text-lime-400 mb-6 border-b pb-2">
                                {event.title}
                            </h3>

                            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 list-none p-0">
                                {event.images.map((img, index) => (
                                    <li key={index}>
                                        <button
                                            onClick={() => openLightbox(event.images, index)}
                                            className="group relative block w-full aspect-square overflow-hidden rounded-md border border-lime-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <Image
                                                src={img.thumbnail}
                                                alt={img.alt}
                                                fill
                                                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <span className="text-white text-xs font-semibold px-2 py-1 bg-black/60 rounded">
                                                    View
                                                </span>
                                            </div>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {activeGallery && (
                <Lightbox
                    open={Boolean(activeGallery)}
                    close={() => setActiveGallery(null)}
                    index={lightboxIndex}
                    slides={activeGallery.map((img) => ({ src: img.fullSize, alt: img.alt }))}
                />
            )}
        </section>
    );
}