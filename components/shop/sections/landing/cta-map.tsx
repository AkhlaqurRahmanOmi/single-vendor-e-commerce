import Image from "next/image";

const CtaMap = () => {
    return (
        <section className="pb-12">
            <div className="shop-container px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="border border-gray-200 rounded-lg">
                        <div className="relative p-24">
                            <h4 className="text-lg font-bold text-black uppercase">Visit Our</h4>
                            <h2 className="text-4xl font-bold text-shop-primary mb-2">Wine Shop</h2>
                            <p className="text-gray-900 font-semibold">Shop premium wines, delivered <br />
                            straight to your door.</p>
                            <Image src="/images/cta-1.png" alt="map" width={500} height={500}  className="absolute bottom-0 right-0" />
                            <Image src="/images/cta-1-bg.png" alt="map" width={500} height={500}  className="absolute -z-20 bottom-0 right-0 w-full h-full opacity-20" />
                            <div className="absolute top-0 left-0 w-full h-full bg-white mix-blend-multiply"></div>
                        </div>
                        <div className="flex items-center gap-4">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8198083920223!2d36.7833!3d-1.2833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTYnNTkuOSJTIDM2wrA0Nyc1OS45IkU!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske"
                                width="100%"
                                height="300"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="rounded-b-lg"
                            ></iframe>
                        </div>
                    </div>
                    <div className="border border-gray-200 rounded-lg">
                        <div className="relative p-24">
                            <h4 className="text-lg font-bold text-black uppercase">Visit Our</h4>
                            <h2 className="text-4xl font-bold text-shop-primary mb-2">Liquor Store</h2>
                            <p className="text-gray-900 font-semibold">Shop premium wines, delivered <br />
                            straight to your door.</p>
                            <Image src="/images/cta-2.png" alt="map" width={500} height={500}  className="absolute bottom-0 right-0" />
                            <Image src="/images/cta-2-bg.png" alt="map" width={500} height={500}  className="absolute opacity-20 -z-20 bottom-0 right-0 w-full h-full" />
                            <div className="absolute top-0 left-0 w-full h-full bg-white mix-blend-multiply"></div>
                        </div>
                        <div className="flex items-center gap-4">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8198083920223!2d36.7833!3d-1.2833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTYnNTkuOSJTIDM2wrA0Nyc1OS45IkU!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske"
                                width="100%"
                                height="300"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="rounded-b-lg"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CtaMap;