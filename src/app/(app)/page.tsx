
'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// The default logged-in route is /analytics.
// This page just handles redirecting to it.
export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/analytics');
  }, [router]);

  return null;
}
