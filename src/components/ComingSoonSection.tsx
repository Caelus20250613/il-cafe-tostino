'use client';

import { Star } from 'lucide-react';

export default function ComingSoonSection() {
  return (
    <section id="coming-soon" className="bg-gradient-to-b from-coffee-lightBeige to-white py-16 sm:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* バッジ */}
        <div className="inline-flex items-center gap-2 bg-coffee-beige text-white px-4 py-2 rounded-full mb-6 font-bold">
          <Star size={16} />
          Coming Soon
        </div>

        {/* タイトル */}
        <h2 className="font-serif text-3xl sm:text-4xl text-coffee-darkBrown font-bold mb-6">
          オンラインストア 2026年開始予定
        </h2>

        {/* メッセージ */}
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          ご自宅でもトスティーノの味を。
        </p>

        <div className="bg-white border-l-4 border-coffee-beige p-6 sm:p-8 rounded-lg shadow-md">
          <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
            来年より、自家焙煎コーヒー豆のオンライン販売を開始いたします。<br />
            <br />
            毎日丁寧に焙煎したコーヒー豆を、ご自宅までお届けする予定です。
            <br />
            徳島から全国へ、トスティーノのこだわりの香りをお届けします。
            <br />
            <br />
            <span className="text-coffee-beige font-bold">準備中です。楽しみにお待ちください。</span>
          </p>
        </div>

        {/* ニュースレター登録 */}
        <div className="mt-10">
          <p className="text-gray-600 mb-4 text-sm">
            開始時にお知らせをご希望の方は、以下よりご登録ください。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="email"
              placeholder="メールアドレス"
              className="px-4 py-3 rounded-lg border border-coffee-beige focus:outline-none focus:ring-2 focus:ring-coffee-beige flex-1 max-w-xs"
            />
            <button className="px-6 py-3 bg-coffee-darkBrown text-white rounded-lg hover:bg-coffee-lightBrown transition font-bold">
              登録する
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
