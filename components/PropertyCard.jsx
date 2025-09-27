import { Bed, House, Toilet } from "lucide-react";
import Image from "next/image";

export default function PropertyCard({
  image,
  title,
  location,
  price,
  bed,
  bath,
  size,
}) {
  return (
    <div className="w-full max-w-sm md:max-w-md lg:max-w-lg rounded-2xl overflow-hidden">
      <div className="relative w-full h-56 md:h-64 lg:h-72">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover rounded-2xl"
        />
      </div>

      <div className="flex flex-col tracking-tight mt-3 px-2">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-base md:text-lg">{title}</h3>
          <p className="font-medium text-sm md:text-base">{price}</p>
        </div>

        <p className="font-light mt-1 text-gray-500 text-sm md:text-base">
          {location}
        </p>

        <div className="flex flex-wrap gap-2 mt-2">
          <div className="flex items-center gap-2 border py-1 px-2 border-gray-300 rounded-xl">
            <Bed size={16} className="text-gray-500" />
            <p className="text-gray-800 text-sm">{bed}</p>
          </div>
          <div className="flex items-center gap-2 border py-1 px-2 border-gray-300 rounded-xl">
            <Toilet size={16} className="text-gray-500" />
            <p className="text-gray-800 text-sm">{bath}</p>
          </div>
          <div className="flex items-center gap-2 border py-1 px-2 border-gray-300 rounded-xl">
            <House size={16} className="text-gray-500" />
            <p className="text-gray-800 text-sm">{size}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
