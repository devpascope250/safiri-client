import React from 'react'
import Link from 'next/link';
import { HomeIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const Unauthorized = () => {
   return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="text-center space-y-8">
        <h1 className="text-9xl font-bold text-gray-800">401</h1>
        
        <p className="text-2xl text-gray-600">
           Sorry! You are not authorized to access this page.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <HomeIcon className="h-5 w-5" />
            Return to Dashboard
          </Link>

         
        </div>
      </div>
    </div>
  );
}

export default Unauthorized
