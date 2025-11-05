import Image from 'next/image';

interface EventData {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
    price: string;
    spotsLeft: number;
    image: string;
    description: string;
}

const EventCard = ({ event }: { event: EventData }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            {/* Event Image */}
            <div className="relative h-64 overflow-hidden">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                />

                {/* Date Tag */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg px-3 py-2 shadow-md">
                    <span className="text-sm font-semibold text-gray-900">
                        {event.date}
                    </span>
                </div>

                {/* Spots Left Tag */}
                <div className="absolute top-4 right-4 bg-yellow-400 rounded-full px-3 py-1">
                    <span className="text-sm font-semibold text-gray-900">
                        {event.spotsLeft} Spots Left
                    </span>
                </div>
            </div>

            {/* Event Details */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {event.title}
                </h3>

                {/* Time */}
                <div className="flex items-center mb-2">
                    <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">{event.time}</span>
                </div>

                {/* Location */}
                <div className="flex items-center mb-4">
                    <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-600">{event.location}</span>
                </div>

                <div className="flex items-center justify-between mt-5 border-t border-gray-200 pt-5">
                    {/* Price */}
                    <div className="">
                        <span className="text-gray-600">Price</span>
                        <div className="text-2xl font-bold text-shop-primary whitespace-nowrap">
                            {event.price}
                        </div>
                    </div>

                    {/* Book Now Button */}
                    <button
                        className={`w-full max-w-[200px] py-3 px-6 cursor-pointer rounded-full font-semibold transition-colors duration-200  border-2 border-primary text-shop-primary bg-white hover:bg-shop-primary hover:text-white`}
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    )
}

export default EventCard;