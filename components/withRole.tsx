'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export const withRole = (
  WrappedComponent: React.ComponentType,
  allowedRoles: userType[],
  redirectPath = '/unauthorized'
) => {
  return function WithRole(props: any) {
    const router = useRouter();
    const { user, loading } = useAuth();

    useEffect(() => {
      if (loading) return;

      // If not authenticated, redirect to /auth
      if (!user) {
        router.push('/auth');
        return;
      }

      // If authenticated but role is not allowed, redirect
      if (!allowedRoles.includes(user.userType as userType)) {
        router.push(redirectPath);
      }
    }, [user, loading, router]);

    // Show loading while checking auth/roles
    if (loading || !user) {
      return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
          <svg className="animate-spin h-10 w-10 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
          </svg>
        </div>
      );
    }

    // Render if user has the correct role
    return <WrappedComponent {...props} />;
  };
};