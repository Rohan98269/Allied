"use client";
import Image from 'next/image';

interface ClientLogo {
    id: string;
    src: string;
    alt: string;
}

// Extract logo data into a clean, maintainable structure
const clientLogos: ClientLogo[] = [
    { id: 'abbott', src: '/abbott-logo.jpg', alt: 'Abbott Laboratories' },
    { id: 'aurobindo', src: '/allied-logo.png', alt: 'Aurobindo Pharma' },
    { id: 'usv', src: '/usv.jpg', alt: 'USV Private Limited' },
    { id: 'pfizer', src: '/apotex.png', alt: 'Pfizer' },
    { id: 'novartis', src: '/julphar.jpg', alt: 'Novartis' },
    { id: 'mylan', src: '/logo1.jpg', alt: 'Mylan' },
    { id: 'dr-reddy', src: '/logo2.png', alt: "Dr. Reddy's Laboratories" },
    { id: 'himalaya', src: '/logo3.png', alt: 'The Himalaya Drug Company' },
    { id: 'torrent', src: '/logo4.png', alt: 'Torrent Pharma' },
    { id: 'cargill', src: '/sun-pharma.jpg', alt: 'Cargill' },
    { id: 'sun-pharma', src: '/usv.jpg', alt: 'Sun Pharma' },
    { id: 'zydus', src: '/sun-pharma.jpg', alt: 'Zydus Cadila' },
    { id: 'cadila', src: '/sun-pharma.jpg', alt: 'Cadila Pharmaceuticals' },
    { id: 'abbott1', src: '/abbott-logo.jpg', alt: 'Abbott Laboratories' },
    { id: 'aurobindo1', src: '/allied-logo.png', alt: 'Aurobindo Pharma' },
    { id: 'usv1', src: '/usv.jpg', alt: 'USV Private Limited' },
    { id: 'pfizer1', src: '/apotex.png', alt: 'Pfizer' },
    { id: 'novartis1', src: '/julphar.jpg', alt: 'Novartis' },
    { id: 'mylan1', src: '/logo1.jpg', alt: 'Mylan' },
    { id: 'dr-reddy2', src: '/logo2.png', alt: "Dr. Reddy's Laboratories" },
    { id: 'himalaya2', src: '/logo3.png', alt: 'The Himalaya Drug Company' },
    { id: 'torrent2', src: '/logo4.png', alt: 'Torrent Pharma' },
    { id: 'cargill2', src: '/sun-pharma.jpg', alt: 'Cargill' },
    { id: 'sun-pharma2', src: '/usv.jpg', alt: 'Sun Pharma' },
    { id: 'zydus2', src: '/sun-pharma.jpg', alt: 'Zydus Cadila' },
    { id: 'cadila2', src: '/sun-pharma.jpg', alt: 'Cadila Pharmaceuticals' }

];

export default function OurClients() {
    return (
        <section id="main-container" className=" pt-25 pb-12 bg-white">
            <div className="container mx-auto px-4 max-w-7xl mt-10">
                <div className="flex flex-wrap justify-center">
                    <div className="w-full">
                        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center list-none p-0">
                            {clientLogos.map((client) => (
                                <li key={client.id} className="flex justify-center items-center p-4 border rounded-md border-lime-300">
                                    <div className="relative w-full h-16 flex items-center justify-center ">
                                        <Image
                                            src={client.src}
                                            alt={client.alt}
                                            fill
                                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                                            className="object-contain"
                                            loading="lazy"
                                        />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}