import PropertyCard from "./PropertyCard";

const properties = [
  {
    id: 1,
    image: "/house-1.jpg",
    title: "Serenity Heights Villas",
    location: "Bogor Tengah",
    price: "$250,000",
    bed: "8",
    bath: "2.5",
    size: "410 m",
  },
  {
    id: 2,
    image: "/house-2.jpg",
    title: "Lakeside Modern Residence",
    location: "Jakarta Selatan",
    price: "$320,000",
    bed: "6",
    bath: "3",
    size: "350 m",
  },
  {
    id: 3,
    image: "/house-3.jpg",
    title: "Palm Grove Estate",
    location: "Bandung Barat",
    price: "$280,000",
    bed: "7",
    bath: "3.5",
    size: "400 m",
  },
];

export default function DiscoverSection() {
  return (
    <section className="mt-10">
      <div className="flex flex-col items-center mx-auto text-center">
        <h2 className="text-3xl md:text-5xl tracking-tight mb-5">
          Discover our top properties
        </h2>
        <p className="tracking-tight max-w-sm">
          Explore handpicked real estate opportunities with high growth
          potential and strong returns.
        </p>
      </div>
      <div className="flex flex-col lg:flex-row gap-8 md:gap-5 items-center mt-15">
        {properties.map((property) => {
          return (
            <PropertyCard
              key={property.id}
              image={property.image}
              title={property.title}
              location={property.location}
              price={property.price}
              bed={property.bed}
              bath={property.bath}
              size={property.size}
            />
          );
        })}
      </div>
    </section>
  );
}
