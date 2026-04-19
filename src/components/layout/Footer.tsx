import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-gray-400 py-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-24">

          {/* Brand */}
          <div className="space-y-6">
            <h3 className="font-heading text-2xl text-white tracking-wider">TOSTINO</h3>
            <p className="text-xs leading-loose font-light opacity-60">
              徳島から世界へ。<br />
              一粒の豆に込めた情熱と、<br />
              静謐な時間をお届けします。
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span className="block text-xs uppercase tracking-widest text-white/40 mb-8">Navigation</span>
            <ul className="space-y-4 text-sm font-light">
              <li><Link href="/store" className="hover:text-white transition-colors">Store</Link></li>
              <li><Link href="/#about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/#access" className="hover:text-white transition-colors">Visit</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact & SNS */}
          <div>
            <span className="block text-xs uppercase tracking-widest text-white/40 mb-8">Contact</span>
            <ul className="space-y-4 text-sm font-light">
              <li>
                <a href="mailto:info@tostino.jp" className="hover:text-white transition-colors">
                  info@tostino.jp
                </a>
              </li>
              <li>
                <a href="tel:088-625-0015" className="hover:text-white transition-colors">
                  088-625-0015
                </a>
              </li>
              <li className="pt-4 flex gap-4 text-xs tracking-widest opacity-60">
                <span className="cursor-pointer hover:text-white transition-colors">INSTAGRAM</span>
                <span className="cursor-pointer hover:text-white transition-colors">X</span>
                <span className="cursor-pointer hover:text-white transition-colors">LINE</span>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <span className="block text-xs uppercase tracking-widest text-white/40 mb-8">Address</span>
            <address className="not-italic text-sm font-light leading-loose opacity-80">
              〒770-0944<br />
              徳島県徳島市<br />
              南昭和町1丁目23<br />
              三谷第一ビル1F
            </address>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest opacity-40">
          <p>&copy; 2025 TOSTINO COFFEE ROASTERS</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors hover:opacity-100">
              Privacy Policy
            </Link>
            <Link href="/legal" className="hover:text-white transition-colors hover:opacity-100">
              特定商取引法
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
