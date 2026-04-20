'use client';

import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-full h-96 sm:h-[500px] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&q=80"
        alt="コーヒーとサンドイッチ"
        fill
        className="object-cover"
        priority
      />
      {/* オーバーレイ */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      {/* テキストコンテンツ */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold mb-4">
          香り高い一杯と、<br />手作りサンドイッチの店。
        </h2>
        <p className="text-lg sm:text-xl text-gray-100 mb-8">
          徳島の日常に、ほっと一息つける時間を。
        </p>
        <a
          href="#menu"
          className="px-6 py-3 bg-coffee-beige text-coffee-darkBrown rounded-full font-bold hover:bg-white transition"
        >
          メニューを見る
        </a>
      </div>
    </section>
  );
}
