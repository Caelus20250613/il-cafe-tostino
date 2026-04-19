
import ContactForm from '@/components/home/ContactForm';
import ShopInfo from '@/components/ShopInfo';
import MenuHighlights from '@/components/MenuHighlights';
import StorePromo from '@/components/StorePromo';



export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax-like fixed attachment */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed -z-10"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2000")',
          }}
        >
          {/* Dark Overlay for contrast */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container mx-auto px-4 z-10 text-center text-white">
          <p className="font-sans tracking-[0.3em] uppercase mb-6 text-sm md:text-base opacity-90 animate-fade-in-up">
            Tokushima, Japan
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-9xl font-bold mb-8 leading-tight animate-fade-in-up [animation-delay:200ms]">
            Roasting<br />Art
          </h1>
          <p className="font-sans text-base md:text-lg tracking-wider opacity-80 max-w-lg mx-auto mb-12 animate-fade-in-up [animation-delay:400ms]">
            日常に、一滴の豊かさを。<br />
            自家焙煎珈琲と過ごす、特別な時間。
          </p>

          <div className="animate-fade-in-up [animation-delay:600ms]">
            <a
              href="/store"
              className="inline-block px-10 py-4 border border-white text-white font-medium tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              VIEW STORE
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce opacity-70">
          <span className="text-xs tracking-widest uppercase writing-mode-vertical">Scroll</span>
          <div className="w-[1px] h-12 bg-white/50 mx-auto mt-2" />
        </div>
      </section>

      {/* Menu Section */}
      <MenuHighlights />

      {/* Store Promo Section */}
      <StorePromo />

      {/* About Section */}
      <section id="about" className="py-32 bg-background-main">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1 relative aspect-[3/4]">
              <div className="absolute inset-0 bg-gray-200 grayscale-0 transition-all duration-700 hover:grayscale-0"
                style={{
                  backgroundImage: 'url("/images/about_collage.png")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
            </div>

            <div className="order-1 md:order-2">
              <span className="text-accent tracking-widest text-xs uppercase block mb-4">Our Story</span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-10 leading-tight">
                Crafting<br />Integrity
              </h2>
              <div className="space-y-8 text-text-secondary leading-loose font-sans font-light">
                <p>
                  2001年、トスティーノは徳島の小さな一角で産声を上げました。<br />
                  「一杯のコーヒーで、日常に静寂と豊かさを」
                </p>
                <p>
                  私たちは、単に豆を焙煎するだけではありません。<br />
                  生産者の想い、土地の風土、そしてあなたの時間。<br />
                  すべてを紡ぎ合わせ、カップの中に表現します。
                </p>
              </div>

              <div className="mt-12 pt-12 border-t border-gray-100 flex gap-12">
                <div>
                  <span className="block text-3xl font-heading text-primary mb-2">Est.</span>
                  <span className="text-xs tracking-widest uppercase text-text-muted">Since 2001</span>
                </div>
                <div>
                  <span className="block text-3xl font-heading text-primary mb-2">100+</span>
                  <span className="text-xs tracking-widest uppercase text-text-muted">Unique Blends</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Access Section */}
      <ShopInfo />

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-secondary mb-4">
              お問い合わせ
            </h2>
            <p className="text-text-secondary">
              ご質問やご予約など、お気軽にお問い合わせください
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
