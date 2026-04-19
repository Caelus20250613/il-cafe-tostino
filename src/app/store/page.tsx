import OnlineStore from '@/components/OnlineStore';

export const metadata = {
  title: 'オンラインストア | Il Cafe Tostino',
  description: 'イルカフェ・トスティーノの自家焙煎コーヒー豆をお取り寄せ。',
};

export default function StorePage() {
  return (
    <main className="min-h-screen">
      <OnlineStore />
    </main>
  );
}
