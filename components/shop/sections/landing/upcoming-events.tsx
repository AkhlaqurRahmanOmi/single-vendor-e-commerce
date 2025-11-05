"use client";
import Link from 'next/link';
import EventCard from '@/components/shop/global/event-card';

const UpcomingEvents = () => {
    // Sample event data
    const events = [
        {
            id: 1,
            title: "Wine & Cheese Pairing Evening",
            date: "15 OCT 2025",
            time: "7:00 PM - 10:00 PM",
            location: "Vino Luxe Lounge, Westlands",
            price: "KShs 4,500",
            spotsLeft: 7,
            image: "/images/event-1.png",
            description: "Join us for an exclusive wine and cheese pairing experience"
        },
        {
            id: 2,
            title: "Premium Wine Tasting Masterclass",
            date: "15 OCT 2025",
            time: "7:00 PM - 10:00 PM",
            location: "Vino Luxe Lounge, Westlands",
            price: "KShs 4,500",
            spotsLeft: 9,
            image: "/images/event-2.png",
            description: "Discover the art of wine tasting with our expert sommelier"
        },
        {
            id: 3,
            title: "Vineyard Experience & Wine Tour",
            date: "15 OCT 2025",
            time: "7:00 PM - 10:00 PM",
            location: "Vino Luxe Lounge, Westlands",
            price: "KShs 4,500",
            spotsLeft: 12,
            image: "/images/event-3.png",
            description: "Experience the magic of vineyards and wine production"
        }
    ];

    return (
        <section className="">
            <div className="shop-container px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="section-title mb-4">
                        Upcoming Events
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Join us for exclusive wine tasting experiences and masterclasses.
                    </p>
                </div>

                {/* Event Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {events.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>

                {/* View All Events Button */}
                <div className="flex justify-center">
                    <Link 
                        href="/events" 
                        className="btn-shop-gradient px-16 py-3 text-lg font-bold"
                    >
                        View All Events
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default UpcomingEvents;
