



// components/ProductsOffered.tsx
import Image from "next/image";
import { ArrowRight } from "lucide-react";

// Product data – replace image paths with your actual images
const products = [
    {
        id: 1,
        title: "Punch & Die Storage Cabinet (PDC)",
        description:
            "Punches & Dies are considered to be the heart of Tableting. Tooling must be stored carefully to prevent corrosion. Among the several storage methods available and practiced, storing of tooling in Cabinets is most preferred and recommended. ALLIED is a leader in the manufacturing of precision engineered Tablet compressed Tool Storage System also known as Punch & Die Storage Cabinet.",
        image: "/product1.png",
        link: "/punch-and-die-cabinet.php",
        imageRight: false, // image on left (default)
    },
    {
        id: 2,
        title: "Material Handling Equipments and Systems",
        description:
            "Allied offers top-notch quality of Material Handling equipments like Pallet Trucks, Electric Stackers, Scissor-type Pallet Trucks, Scissor Platform Lift, etc. And Material Handling Systems like Conveyors, Incline Conveyors, Turntables, 90 deg Conveyors, SS Slat Conveyors, etc. specifically manufactured in SS304 grade to fulfill and comply with the needs of the Pharmaceutical Industry.",
        image: "/product2.png",
        link: "/tool-care-validation.php",
        imageRight: true,
    },
    {
        id: 3,
        title: "Punch Inspection Kits",
        description:
            "Tablet compression tooling which is vital element of tablet compression machines, ensures that the end product (tablets) conform to designed dimensions, tolerances and finish. For entry point inspection of tooling and also monitoring deviations in their dimensions during exploitation, ALLIED offers INSPECTION KIT for checking critical dimensions of dies and punches.",
        image: "/product3.png",
        link: "/punch-inspection-kits.php",
        imageRight: false,
    },
    {
        id: 4,
        title: "Punch Polishing Kits",
        description:
            "Tablet compression tooling which is vital element of Tablet compression machines, ensures that the end product (Tablets) conform to designed dimensions, tolerances and finish. For entry point inspection of tooling and also monitoring deviations in their dimensions during exploitation, ALLIED offers Polishing KIT for cleaning dies and punches. Provided in two models – Standard Polishing Kit & Polishing Kit with Extra Items.",
        image: "/product4.png",
        link: "/punch-polishing-kits.php",
        imageRight: true,
    },
    {
        id: 5,
        title: "Clean Room Furniture",
        description:
            "Allied industries have been manufacturing a wide range of SS Staff Locker. These are prepared under the expert guidance of our brilliant engineers who are able in conceptualizing every requirement of the client with customized solutions. These lockers are specially designed with same size partitions to keep various items safety. It also comes with lock system. They are very strong and secure that is manufactured from international quality Stainless steel so that user can enjoy the real benefits of the product. Cost effective prices is an extra advantage of this locker.",
        image: "/product5.png",
        link: "/clean-room-furniture.php",
        imageRight: false,
    },
    {
        id: 6,
        title: "Process Machinery and Equipments",
        description:
            "Allied offers a superlative range of process machinery and equipments which are accustomed in the Granulation Plants, Sterile Plants, Oral Solid Dosage Plants, etc. of the Pharmaceutical Industry.",
        image: "/product1.png",
        link: "/process-machinery-equipments.php",
        imageRight: true,
    },
];

export default function ProductsOffered() {
    return (
        <section className="products-offered py-12 bg-white ">
                <div className="container mx-auto px-4  sm:px-6 lg:px-8 max-w-7xl border border-lime-500 rounded-sm">
                {/* Title Row */}
                <div className="flex  flex-col  sm:flex-row justify-between items-start sm:items-center mb-10 mt-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                        <strong>Products</strong> Category
                    </h2>
                    <a
                        href="/AlliedE-Catalogue.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 sm:mt-0 inline-flex items-center bg-lime-500 hover:bg-lime-600 text-white font-semibold px-6 py-3 rounded transition duration-300"
                    >
                        E Catalogue
                    </a>
                </div>

                {/* Product Grid */}
                <div className="space-y-16">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className={`flex flex-col ${product.imageRight ? "lg:flex-row-reverse" : "lg:flex-row"
                                } gap-8 lg:gap-12 items-center`}
                        >
                            {/* Image */}
                            <div className="w-full lg:w-1/2 relative h-64 sm:h-72 lg:h-80 rounded-lg overflow-hidden shadow-md flex-shrink-0 hover:scale-105 transition-all duration-300 hover:border border-lime-200">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>

                            {/* Content */}
                            <div className="w-full lg:w-1/2 space-y-4 border-b-4 border-lime-500 rounded-sm p-2">
                                <h4 className="text-xl sm:text-2xl font-bold text-gray-900">
                                    {product.title}
                                </h4>
                                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                                    {product.description}
                                </p>
                                <a
                                    href={product.link}
                                    className="inline-flex items-center text-lime-500 hover:text-lime-600 font-semibold transition-colors"
                                >
                                    read more <ArrowRight className="ml-2 w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}