"use client";
import Image from 'next/image';
import Link from 'next/link';

const OurStory = () => {
    return (
        <section className="">

            <div className="container bg-white mx-auto px-12! py-20 rounded-lg border border-gray-100 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left side - Text content */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                                Our Story
                            </h2>
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-8">
                                About California Wines By Rose
                            </h3>
                            <span className="text-[150px] leading-[98px] text-[#F6F1E0] italic">1985</span>
                        </div>

                    </div>

                    <div className="max-w-lg">
                        <p className="text-lg text-gray-700 leading-relaxed mb-8">
                            Like all good Ideas, California wines by Rose was conceptualized out of great love;
                            a great love and desire of sharing a passion and taste of North America&apos;s wines with Kenya.
                            Rose has partnered with wineries in California, Washington, and Oregon to import,
                            distribute, and sell wines in East and Central Africa, focusing on Kenya, Rose Musyoka&apos;s native home.
                        </p>

                        <Link
                            href="/about"
                            className="inline-block px-8 py-3 border-2 border-[#a42062] bg-white text-[#a42062] font-semibold rounded-full hover:bg-[#a42062] hover:text-white transition-all duration-300"
                        >
                            Read More
                        </Link>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-8">
                    {/* Image 1 - Rose with wine bottle */}
                    <div className="relative group aspect-450/600 overflow-hidden">
                        <Image
                            src="/images/story-1.png"
                            alt="Rose holding wine bottle in wine shop"
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                    <div className="relative group aspect-450/600 overflow-hidden">
                        <Image
                            src="/images/story-2.png"
                            alt="Rose holding wine bottle in wine shop"
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                    <div className="relative group aspect-450/600 overflow-hidden">
                        <Image
                            src="/images/story-3.png"
                            alt="Rose holding wine bottle in wine shop"
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurStory;
