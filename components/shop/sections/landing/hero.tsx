import Image from "next/image";
import WineglassIcon from "../../svgs/wineglass";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import WineSpiritIcon from "../../svgs/winespirit";
import Link from "next/link";
import ChairIcon from "../../svgs/chair";
import GiftboxIcon from "../../svgs/giftbox";
import FeatureCard from "../../global/feature-card";
import DeliveryTruckIcon from "../../svgs/delivery-truck";
import Wineglass2Icon from "../../svgs/wineglass2";
import PercentageIcon from "../../svgs/percentage";

const Hero = () => {
    return (
        <>
        <section className="py-6 md:py-10 bg-shop-gradient">
            <div className="shop-container">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    {/* left side */}
                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                            Discover Sophisticated <span className="text-shop-secondary">Wines of California & Washington</span> In Kenya
                        </h1>
                        <p className="text-base sm:text-lg text-white mt-6 md:mt-8 mb-8 md:mb-12 max-w-[711px] mx-auto lg:mx-0">
                        Premium wine collection, exclusive wine tastings, personalised events and
                        doorstep delivery across Kenya. Reward yourself with our sophisticated wines.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 md:mb-8">
                            <Link href="/" className="btn-shop-primary text-lg md:text-xl font-bold text-white inline-flex items-center gap-2 py-3 md:py-4 px-6 md:px-8 w-full sm:w-auto justify-center">
                                <WineglassIcon />
                                <span>Shop Wines</span>
                                <ArrowRightIcon className="w-5" />
                            </Link>
                            <Link href="/" className="btn-shop-primary text-lg md:text-xl font-bold text-white inline-flex items-center gap-2 py-3 md:py-4 px-6 md:px-8 w-full sm:w-auto justify-center">
                                <WineSpiritIcon />
                                <span>Shop Spirits & Beers</span>
                                <ArrowRightIcon className="w-5" />
                            </Link>
                        </div>
                        <button className="btn-shop-secondary text-lg md:text-xl font-bold text-shop-primary inline-flex items-center gap-3 py-3 md:py-4 px-6 md:px-8 w-full sm:w-auto justify-center">
                            <ChairIcon />
                            <span>Book Wine Lounge Experience</span>
                            <ArrowRightIcon className="w-5" />
                        </button>
                    </div>
                    {/* right side */}
                    <div className="shrink-0 order-first lg:order-last">
                        <Image 
                            src="/images/hero.png" 
                            alt="hero" 
                            width={523} 
                            height={630} 
                            className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-none h-auto"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
        <section className="py-6 md:py-10 bg-shop-gradient opacity-90">
            <div className="shop-container">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 items-center">
                    <FeatureCard title="Buy 1 Get 2nd" subtitle="50% Off" icon={<GiftboxIcon />} />
                    <FeatureCard title="Free Delivery" subtitle="Orders 5000+" icon={<DeliveryTruckIcon />} />
                    <FeatureCard title="Unwined With Wine" subtitle="Friday Ksh 550/Glass" icon={<Wineglass2Icon />} />
                    <FeatureCard title="Get 5% OFF" subtitle="Your First Order" icon={<PercentageIcon />} />
                </div>
            </div>
        </section>
        </>
    )
}

export default Hero;