'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LockClosedIcon, EnvelopeIcon, ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useAuth } from '@/context/AuthContext'; // Assuming you have an AuthContext for managing authentication state
import Head from 'next/head';
export default function LoginPage() {
   const router = useRouter();
   const { login, user, loading } = useAuth();
      useEffect(() => {
         if (user && !loading) {
         return userRedirect(user?.userType ?? "PARTNER_STAFF");
         }
     }, [user, loading, router]);
   
     
 const formIk = useFormik({
  initialValues: {
   email: '',
   password: '',
  },
  validationSchema: Yup.object({
   email: Yup.string().required('Email is required').email('Invalid email address'),
   password: Yup.string().required('Password is required'),
  }),
  onSubmit: async(values) => {
    try {
    const loggedInUser =  await login(values.email, values.password);
      userRedirect(user?.userType ?? "PARTNER_STAFF");
    } catch (error) {
      const errorMessage = (error instanceof Error && error.message) ? error.message : 'Login failed';
      formIk.setErrors({ email: errorMessage }); // Set form errors if login fails
    }
  },
 });

function userRedirect(userTyp: userType) {
  // use switch
  switch (userTyp) {
    case "ADMIN":
      window.location.href = "/dashboard/admin";
      break;
    case "PARTNER_ADMIN":
      window.location.href = "/dashboard/partner";
      break;
    case "PARTNER_STAFF":
      window.location.href = "/dashboard/staff";
      break;
    default:
      window.location.href = "/";
  }
 }

  if (!user && loading) {
       return (
         <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
           <svg className="animate-spin h-10 w-10 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
           </svg>
         </div>
       );
     }

  if(user && !loading){
    return userRedirect(user.userType);
  }

  return (
    <>
    <Head>
      <title>Logistics Dashboard - Login</title>
      <meta name="description" content="Logistics Dashboard Admin Portal - Sign in to manage your logistics operations" />
      <link rel="icon" href="/favicon.ico" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#4F46E5" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    </Head>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Decorative header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-6 px-8">
            <h1 className="text-2xl font-bold text-white">Logistics Dashboard</h1>
            <p className="text-blue-100 mt-1">Admin Portal</p>
          </div>
          
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
              <p className="text-gray-500 mt-2">Sign in to manage your logistics operations</p>
            </div>

            {formIk.errors && Object.keys(formIk.errors).length > 0
             && (
              <div className="mb-6 flex items-center gap-3 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{
                  Object.values(formIk.errors).join(', ')
                  }</p>
              </div>
            )}

            <form className="space-y-5" onSubmit={formIk.handleSubmit}>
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
                    value={formIk.values.email}
                    onChange={formIk.handleChange}
                    className={`block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${formIk.errors.email && formIk.touched.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LockClosedIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    value={formIk.values.password}
                    onChange={formIk.handleChange}
                    className={`block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${formIk.errors.password && formIk.touched.password ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 cursor-pointer">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <Link href="/auth/forgot-password" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                    Forgot password?
                  </Link>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={formIk.isSubmitting}
                  className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed`}
                >
                  {formIk.isSubmitting ? (
                    <>
                      <ArrowPathIcon className="animate-spin h-5 w-5 mr-2" />
                      Signing in...
                    </>
                  ) : (
                    'Sign in'
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              Don't have an account?{' '}
              <Link href="/auth/register" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Request access
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Logistics Dashboard. All rights reserved.
        </div>
      </div>
    </div>
    </>
  );
}