'use client';

import Link from 'next/link';

export default function StoreLink() {
  return (
    <Link href="/store" className="inline-block">
      {/* このコンポーネントはクライアント側でLink機能を提供 */}
    </Link>
  );
}
