import Image from "next/image";

export default function FulfilSection() {
  return (
    <section className="mt-20 flex flex-col items-center">
      <h2 className="uppercase text-sm md:text-[16px] tracking-tighter mb-7">Fulfil your dreams</h2>
      <p className="text-3xl md:text-5xl max-w-3xl text-center tracking-tighter font-light md:leading-15 mb-10">
        "Resido is committed to providing the best service in meeting your
        property needs for your future"
      </p>
      <div className="flex items-center gap-3 mb-10">
        <Image src={"/khaleel.jpeg"} width={50} height={50} alt="Khaleel Alhaji" className="rounded-full w-10 h-10" />
        <div>
          <p className="tracking-tight font-semibold">Khaleel Alhaji</p>
          <p className="text-xs tracking-tight">Founder of Residio</p>
        </div>
      </div>
    </section>
  );
}
