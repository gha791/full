
'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { usePathname, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

const publicRoutes = ['/login', '/signup', '/accept-invitation', '/'];
const appRoutePrefix = '/';

export default function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) {
      return; 
    }

    const isPublicRoute = publicRoutes.includes(pathname);
    
    // If user is not logged in and tries to access a protected route
    if (!user && !isPublicRoute) {
      router.push('/login');
      return;
    }

    // If a logged-in user tries to access a public-only route (like login or landing page)
    if (user && isPublicRoute) {
       router.push('/analytics'); // Default route for logged-in users
       return;
    }
  }, [user, loading, router, pathname]);

  if (loading) {
     return (
        <div className="flex min-h-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
     )
  }
  
  // Render children (the page) if auth check is complete
  return <>{children}</>;
}
