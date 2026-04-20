'use client';



export default function ShopInfo() {
  return (
    <section id="access" className="bg-background-main py-32 border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Info Side */}
          <div className="space-y-16">
            <div>
              <span className="text-accent tracking-[0.3em] text-xs uppercase block mb-4">Location</span>
              <h2 className="font-heading text-4xl font-bold text-primary mb-6">
                Visit Us
              </h2>
              <p className="text-text-secondary font-light leading-relaxed">
                徳島市の静かな一角。<br />
                コーヒーの香りに包まれた、特別な時間をお過ごしください。
              </p>
            </div>

            <div className="space-y-10">
              <div className="group">
                <span className="block text-xs uppercase tracking-widest text-text-muted mb-2">Address</span>
                <p className="text-primary font-heading text-xl">
                  徳島県徳島市南昭和町1丁目23<br />三谷第一ビル1F
                </p>
              </div>

              <div className="group">
                <span className="block text-xs uppercase tracking-widest text-text-muted mb-2">Hours</span>
                <p className="text-primary font-heading text-xl">
                  10:00 - 17:00 <span className="text-sm font-sans text-text-secondary ml-2">(Mon - Sat)</span>
                </p>
                <p className="text-text-secondary text-sm mt-1">
                  Closed: Sun & Holidays / Irregular Holidays<br />
                  <span className="text-xs opacity-80">日祝定休・不定休あり</span>
                </p>
              </div>

              <div className="group">
                <span className="block text-xs uppercase tracking-widest text-text-muted mb-3">Connect & Follow</span>
                <p className="text-primary font-heading text-xl transition-colors hover:text-accent mb-4">
                  <a href="tel:+81886250015">088-625-0015</a>
                </p>

                {/* SNS Links Container */}
                <div className="flex flex-wrap gap-6 items-center">
                  {/* Instagram */}
                  <a href="#" className="group flex items-center gap-2 text-text-secondary hover:text-accent transition-colors">
                    <span className="text-sm tracking-widest uppercase">Instagram</span>
                    {/* Placeholder for QR Code trigger/popover if implemented later */}
                  </a>

                  {/* X (Twitter) */}
                  <a href="#" className="group flex items-center gap-2 text-text-secondary hover:text-accent transition-colors">
                    <span className="text-sm tracking-widest uppercase">X</span>
                  </a>

                  {/* LINE */}
                  <a href="#" className="group flex items-center gap-2 text-text-secondary hover:text-accent transition-colors">
                    <span className="text-sm tracking-widest uppercase">LINE</span>
                  </a>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 tracking-wider">
                  * Official accounts coming soon
                </p>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="w-full h-[500px] bg-gray-100 grayscale hover:grayscale-0 transition-all duration-700 ease-in-out relative">
            {/* Simple cover until interaction? or just direct iframe */}
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="opacity-80 hover:opacity-100 transition-opacity duration-500"
              src="https://maps.google.com/maps?q=徳島県徳島市南昭和町1丁目23&output=embed&z=15"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border border-black/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

