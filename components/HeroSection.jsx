import Link from "next/link";
import Navbar from "./Navbar";
import { Playfair_Display } from "next/font/google";
import { Search } from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["800"],
});

export default function HeroSection() {
  return (
    <section className="bg-[url('/bg-image.jpg')] min-h-screen bg-fixed bg-cover bg-black/50 bg-blend-multiply py-3 px-2">
      <Navbar />
      <div className="flex flex-col items-center justify-center mt-30">
        <h1
          className={`${playfair.className} text-white text-[40px] md:text-7xl text-center capitalize`}
        >
          Curated Luxury. <br /> Exceptional Living.
        </h1>
        <p className="text-white text-center mt-10 text-lg">
          Handpicked properties in the world's finest locations
        </p>
        <Link
          href="#"
          className="text-sm bg-white text-black rounded-3xl py-2 px-6 font-medium hover:bg-slate-200 mt-5 transition transform duration-300 hover:scale-105
"
        >
          Discover Properties
        </Link>

        <div className="flex flex-wrap gap-4 md:gap-10 lg:gap-20 mt-20 md:mt-40 border border-white/20 rounded-lg backdrop-blur-md py-6 md:py-10 px-6 md:px-14 bg-white/10 items-center justify-center md:justify-start">
          <div className="flex flex-col gap-2 text-white w-full sm:w-auto">
            <p className="ml-1">Category</p>
            <select name="" id="" className="font-bold">
              <option value="">Rent/Buy</option>
              <option value="rent">Rent</option>
              <option value="buy">Buy</option>
            </select>
          </div>

          <div className="flex flex-col gap-2 text-white w-full sm:w-auto">
            <p className="ml-1">Location</p>
            <select name="" id="" className="font-bold">
              <option value="la">LA,USA</option>
              <option value="fl">FL,USA</option>
              <option value="mh">MH,USA</option>
            </select>
          </div>

          <div className="flex flex-col gap-2 text-white w-full sm:w-auto">
            <p className="ml-1">Type</p>
            <select name="" id="" className="font-bold">
              <option value="">Estate</option>
              <option value="penthouse">Penthouse</option>
              <option value="villa">Villa</option>
              <option value="mansion">Mansion</option>
            </select>
          </div>

          <div className="flex flex-col gap-2 text-white w-full sm:w-auto">
            <p className="ml-1">Pricing</p>
            <select name="" id="" className="font-bold">
              <option value="200">$200k-$500k</option>
              <option value="1m">$1M-$5M</option>
              <option value="10m">$10M-$50M</option>
            </select>
          </div>

          <div>
            <button className="p-3 rounded-full cursor-pointer bg-slate-100/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
              <Search className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
