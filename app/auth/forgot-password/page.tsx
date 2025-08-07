'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { EnvelopeIcon, ArrowPathIcon, ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { useFormik } from 'formik';
import * as Yup from 'yup'; 
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
export default function ForgotPasswordPage() {
  const router = useRouter();
  const [errors, setErrors] = useState('');
  const [message, setMessage] = useState('');

  const forgotFormIk = useFormik({
    initialValues: {
      email: ''
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    }),
    onSubmit: async (values, { setErrors }) => {
      try {
        const response = await fetch(`${BACKEND_URL}/reset-password`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: values.email }),
        });
        if (response.ok) {
          setMessage('If an account exists with this email, you will receive a password reset link shortly.');
        } else {
          const data = await response.json();
          setErrors({ email: data.message || 'Request failed. Please try verify Your Email, maybe not exist in our system.' });
        }
      } catch (error) {
        setErrors({ email: 'An unexpected error occurred. Please try again later.' });
      }
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Decorative header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-6 px-8">
            <h1 className="text-2xl font-bold text-white">Password Recovery</h1>
            <p className="text-blue-100 mt-1">Reset your account access</p>
          </div>
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Forgot Password?</h2>
              <p className="text-gray-500 mt-2">Enter your email to receive a reset link</p>
            </div>

            {errors || Object.keys(forgotFormIk.errors).length > 0 && (
              <div className="mb-6 flex items-center gap-3 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{errors || Object.values(forgotFormIk.errors).join(', ')}</p>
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
              <form className="space-y-5" onSubmit={forgotFormIk.handleSubmit}>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                       value={forgotFormIk.values.email}
                      onChange={forgotFormIk.handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${forgotFormIk.errors.email && forgotFormIk.touched.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                      placeholder="your@email.com"
                    />
                    
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={forgotFormIk.isSubmitting}
                    className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed`}
                  >
                    {forgotFormIk.isSubmitting ? (
                      <>
                        <ArrowPathIcon className="animate-spin h-5 w-5 mr-2" />
                        Sending...
                      </>
                    ) : (
                      'Send Reset Link'
                    )}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 text-center text-sm text-gray-500">
              Remember your password?{' '}
              <Link href="/auth/login" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Sign in here
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Logistics Dashboard. All rights reserved.
        </div>
      </div>
    </div>
  );
}