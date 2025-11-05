import { RatingStar } from "@/components/shop/atoms/RatingStar";
import Image from "next/image";

interface Testimonial {
    id: number;
    name: string;
    position: string;
    image: string;
    testimonial: string;
    rating: number;
}

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-10 flex flex-col gap-6 items-center justify-center">
            <q className="text-center text-2xl font-semibold">{testimonial.testimonial}</q>
            <div className="flex items-center gap-4">
                <Image src={testimonial.image} alt={testimonial.name} width={60} height={60} className="rounded-full" />
                <div>
                    <h3 className="text-lg font-semibold text-shop-primary">{testimonial.name}</h3>
                    <p className="text-sm text-gray-900">{testimonial.position}</p>
                    <div className="flex items-center">
                        <RatingStar size="sm" />
                        <RatingStar size="sm" />    
                        <RatingStar size="sm" />    
                        <RatingStar size="sm" />    
                        <RatingStar size="sm" />    
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TestimonialCard;