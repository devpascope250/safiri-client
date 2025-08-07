'use client';
import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { LockClosedIcon, ArrowPathIcon, ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import * as Yup from 'yup';
import { useFormik } from 'formik';
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
export default function ResetPasswordPage() {
  // get token from query params
  const router = useRouter();

  const token = useParams()?.token;
  const [message, setMessage] = useState('');
  const [error, setErrors] = useState('');
  const resetFormIk = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters')
        .matches(/[a-zA-Z]/, 'Password must contain letters')
        .matches(/\d/, 'Password must contain numbers'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), undefined], 'Passwords must match')
        .required('Confirm Password is required'),
    }),
    onSubmit: async (values, { setErrors }) => {
      try {
        const response = await fetch(`${BACKEND_URL}/reset-with-new-password/${token}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: values.password, confirmPassword: values.confirmPassword }),
        });

        if (response.ok) {
          setMessage('Your password has been reset successfully. You can now log in.');
        } else {
          const data = await response.json();
          setErrors({ password: data.message || 'Failed to reset password. Please try again.' });
        }
      } catch (error) {
        setErrors({ password: 'An unexpected error occurred. Please try again later.' });
      } 
    },
  });

  return (
    <Suspense fallback={<div>Loading...</div>}>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Decorative header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-6 px-8">
            <h1 className="text-2xl font-bold text-white">Create New Password</h1>
            <p className="text-blue-100 mt-1">Choose a strong, secure password</p>
          </div>
          
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Reset Password</h2>
              <p className="text-gray-500 mt-2">Enter your new password below</p>
            </div>

            {error || Object.keys(resetFormIk.errors).length > 0 && (
              <div className="mb-6 flex items-center gap-3 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{error || Object.values(resetFormIk.errors).join(', ')}</p>
              </div>
            )}

            {message ? (
              <div className="mb-6 flex items-center gap-3 bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0" />
                <div>
                  <p className="text-sm text-green-600">{message}</p>
                  <div className="mt-3 text-center">
                    <Link 
                      href="/auth" 
                      className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                    >
                      Back to login
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={resetFormIk.handleSubmit}>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LockClosedIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      value={resetFormIk.values.password}
                      onChange={resetFormIk.handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${resetFormIk.errors.password && resetFormIk.touched.password ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                      placeholder="••••••••"
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Must be at least 8 characters with a mix of letters and numbers
                  </p>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LockClosedIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      value={resetFormIk.values.confirmPassword}
                      onChange={resetFormIk.handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${resetFormIk.errors.confirmPassword && resetFormIk.touched.confirmPassword ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={resetFormIk.isSubmitting}
                    className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-80 disabled:cursor-not-allowed cursor-pointer`}
                  >
                    {resetFormIk.isSubmitting ? (
                      <>
                        <ArrowPathIcon className="animate-spin h-5 w-5 mr-2" />
                        Resetting...
                      </>
                    ) : (
                      'Reset Password'
                    )}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 text-center text-sm text-gray-500">
              Need help?{' '}
              <Link href="/support" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Contact support
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Logistics Dashboard. All rights reserved.
        </div>
      </div>
    </div>
    </Suspense>
  );
}