import Image from "next/image";

export default function ShopHeroBanner() {
  return (
    <div className="relative w-full h-[200px] md:h-[250px] rounded-lg overflow-hidden mb-8">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#4a1f46] to-[#8b1538]">
        <Image
          src="/images/Poster.png"
          alt="Wine bottles"
          fill
          className="object-cover opacity-50"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-start px-8 md:px-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
          Reward Yourself with
        </h1>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#ffd862]">
          Our Sophisticated Wines
        </h2>
      </div>
    </div>
  );
}
