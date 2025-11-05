import Image from "next/image";
import WineLounge1 from "@/components/shop/svgs/wine-lounge-1";
import WineLounge2 from "@/components/shop/svgs/wine-lounge-2";
import WineLounge3 from "@/components/shop/svgs/wine-lounge-3";
import WineLounge4 from "@/components/shop/svgs/wine-lounge-4";

const WineLounge = () => {
    return (
        <section className="py-16">
            <div className="shop-container p-12 rounded-lg border border-gray-100 bg-white">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
                        Wine Lounge Experience
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                        Reserve your table for an unforgettable wine tasting experience
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-12">
                    {/* Left Side - Image */}
                    <div className="order-2 lg:order-1">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <Image 
                                src="/images/wine-lounge.png" 
                                alt="Wine Lounge Interior" 
                                width={600} 
                                height={400} 
                                className="w-full h-auto"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="order-1 lg:order-2">
                        <h3 className="max-w-[450px] text-3xl md:text-[40px] font-bold text-gray-800 mb-6">
                            Experience the Essence of Wine Culture
                        </h3>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Step into our exclusive Wine Lounge — where sophistication meets flavor. 
                            Enjoy curated tastings, intimate gatherings, and a journey through California&apos;s 
                            finest wines right here in Kenya.
                        </p>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Expert Sommeliers */}
                            <div className="flex items-start gap-4">
                                <div className="shrink-0">
                                    <span className="p-1.5 inline-flex items-center justify-center rounded-lg border border-[#EDE9D9] bg-[#FCF9F4]">
                                        <WineLounge1 />
                                    </span>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-2">
                                        Expert Sommeliers
                                    </h4>
                                    <p className="text-gray-600 text-sm">
                                        Guided tastings from certified wine experts.
                                    </p>
                                </div>
                            </div>

                            {/* Premium Selection */}
                            <div className="flex items-start gap-4">
                                <div className="shrink-0">
                                <span className="p-1.5 inline-flex items-center justify-center rounded-lg border border-[#EDE9D9] bg-[#FCF9F4]">
                                        <WineLounge2 />
                                    </span>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-2">
                                        Premium Selection
                                    </h4>
                                    <p className="text-gray-600 text-sm">
                                        Handpicked California wines and gourmet pairings.
                                    </p>
                                </div>
                            </div>

                            {/* Intimate Ambience */}
                            <div className="flex items-start gap-4">
                                <div className="shrink-0">
                                    <span className="p-1.5 inline-flex items-center justify-center rounded-lg border border-[#EDE9D9] bg-[#FCF9F4]">
                                            <WineLounge3 />
                                    </span>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-2">
                                        Intimate Ambience
                                    </h4>
                                    <p className="text-gray-600 text-sm">
                                        Cozy, refined, and perfect for small gatherings.
                                    </p>
                                </div>
                            </div>

                            {/* Prime Location */}
                            <div className="flex items-start gap-4">
                                <div className="shrink-0">
                                    <span className="p-1.5 inline-flex items-center justify-center rounded-lg border border-[#EDE9D9] bg-[#FCF9F4]">
                                        <WineLounge4 />
                                    </span>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-800 mb-2">
                                        Prime Location
                                    </h4>
                                    <p className="text-gray-600 text-sm">
                                        Easily accessible in the heart of Nairobi.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Call to Action Button */}
                <div className="text-center">
                    <button className="btn-shop-gradient px-12 py-4 text-xl font-bold text-white rounded-full hover:opacity-90 transition-opacity duration-300 shadow-lg">
                        Book a Table Now!
                    </button>
                </div>
            </div>
        </section>
    );
};

export default WineLounge;
