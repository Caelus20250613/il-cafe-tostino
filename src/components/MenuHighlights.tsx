
import Image from 'next/image';

const menuItems = [
  {
    title: 'ROAST',
    subtitle: '自家焙煎コーヒー',
    description: '厳選した豆を丁寧にハンドドリップで。\n毎日異なる豆の表情を、カップの中に。\n\nWe carefully hand-drip selected beans.\nEnjoy new expressions of coffee every day.',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'BREAD',
    subtitle: '特製サンドイッチ',
    description: '店内で毎朝焼き上げる自家製パン。\n小麦の香りと、新鮮な具材のハーモニー。\n\nHomemade bread baked fresh every morning.\nHarmony of wheat aroma and fresh ingredients.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
  },
];

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-24">
          <span className="text-accent tracking-[0.3em] text-xs uppercase block mb-4">Menu</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            Curated<br />Tastes
          </h2>
        </div>

        <div className="space-y-32">
          {menuItems.map((item, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row gap-12 md:gap-24 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative aspect-[4/5] overflow-hidden group">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <h3 className="font-heading text-5xl md:text-6xl text-primary font-bold mb-4 ml-[-2px]">
                  {item.title}
                </h3>
                <p className="text-accent font-heading text-xl mb-8">
                  {item.subtitle}
                </p>
                <div className="h-px w-12 bg-gray-200 mb-8 mx-auto md:mx-0" />
                <p className="text-text-secondary text-base leading-loose font-light whitespace-pre-line">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

