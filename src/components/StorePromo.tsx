import Link from 'next/link';

export default function StorePromo() {
  return (
    <section id="online-store" className="bg-primary text-white py-32 relative overflow-hidden">
      {/* Abstract Background Shape */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <span className="text-accent tracking-[0.3em] text-xs uppercase block mb-6 animate-pulse">
          Online Store
        </span>

        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8">
          Tostino at Home
        </h2>

        <p className="text-gray-400 text-lg font-light max-w-xl mx-auto mb-12 leading-loose">
          徳島から全国へ。<br />
          焙煎したての香りを、そのまま閉じ込めてお届けします。
        </p>

        <Link
          href="/store"
          className="inline-block border border-white/20 text-white px-12 py-4 hover:bg-white hover:text-black transition-all duration-500 tracking-widest text-sm"
        >
          EXPLORE BEANS
        </Link>
      </div>
    </section>
  );
}
