'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { 
  EnvelopeIcon, 
  LockClosedIcon, 
  UserIcon, 
  BuildingOfficeIcon,
  PhoneIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function SignupPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form validation schema
  const validationSchema = Yup.object().shape({
    firstName: Yup.string()
      .min(2, 'Too Short!')
      .max(50, 'Too Long!')
      .required('Required'),
    lastName: Yup.string()
      .min(2, 'Too Short!')
      .max(50, 'Too Long!')
      .required('Required'),
    company: Yup.string()
      .min(2, 'Too Short!')
      .max(100, 'Too Long!')
      .required('Required'),
    email: Yup.string()
      .email('Invalid email')
      .required('Required'),
    phone: Yup.string()
      .matches(/^[0-9]+$/, 'Must be only digits')
      .min(10, 'Too Short!')
      .max(15, 'Too Long!')
      .required('Required'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
        'Must contain uppercase, lowercase, number and special character'
      )
      .required('Required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Required'),
    terms: Yup.boolean()
      .oneOf([true], 'You must accept the terms and conditions')
  });

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      company: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      terms: false
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      setSubmitError('');
      
      try {
        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstName: values.firstName,
            lastName: values.lastName,
            company: values.company,
            email: values.email,
            phone: values.phone,
            password: values.password
          }),
        });

        if (response.ok) {
          setSubmitSuccess(true);
          // Redirect to verification page or show success message
        } else {
          const data = await response.json();
          setSubmitError(data.message || 'Registration failed. Please try again.');
        }
      } catch (err) {
        setSubmitError('An unexpected error occurred. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }
  });

  // Input field component to reduce repetition
  const FormInput = ({ name, label, icon, type = 'text', placeholder }: {
    name: string;
    label: string;
    icon: React.ReactNode;
    type?: string;
    placeholder?: string;
  }) => (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        <input
          id={name}
          name={name}
          type={type}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={
            typeof formik.values[name as keyof typeof formik.values] === 'boolean'
              ? ''
              : String(formik.values[name as keyof typeof formik.values] ?? '')
          }
          className={`block w-full pl-10 pr-3 py-2.5 border ${
            formik.touched[name as keyof typeof formik.touched] && formik.errors[name as keyof typeof formik.errors]
              ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
          } rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
          placeholder={placeholder}
        />
      </div>
      {formik.touched[name as keyof typeof formik.touched] && formik.errors[name as keyof typeof formik.errors] ? (
        <p className="mt-1 text-sm text-red-600">{formik.errors[name as keyof typeof formik.errors]}</p>
      ) : null}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl"> {/* Wider container for signup form */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Decorative header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-6 px-8">
            <h1 className="text-2xl font-bold text-white">Create Your Account</h1>
            <p className="text-blue-100 mt-1">Join our logistics platform</p>
          </div>
          
          <div className="p-8">
            {submitSuccess ? (
              <div className="text-center py-8">
                <CheckCircleIcon className="mx-auto h-16 w-16 text-green-500" />
                <h2 className="mt-4 text-2xl font-bold text-gray-800">Registration Successful!</h2>
                <p className="mt-2 text-gray-600">
                  We've sent a verification email to {formik.values.email}. Please check your inbox.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => router.push('/auth/login')}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Go to Login
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800">Get Started</h2>
                  <p className="text-gray-500 mt-2">Create your logistics admin account</p>
                </div>

                {submitError && (
                  <div className="mb-6 flex items-center gap-3 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-500 flex-shrink-0" />
                    <p className="text-sm text-red-600">{submitError}</p>
                  </div>
                )}

                <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Column */}
                  <div>
                    <FormInput
                      name="firstName"
                      label="First Name"
                      icon={<UserIcon className="h-5 w-5 text-gray-400" />}
                      placeholder="John"
                    />
                    <FormInput
                      name="lastName"
                      label="Last Name"
                      icon={<UserIcon className="h-5 w-5 text-gray-400" />}
                      placeholder="Doe"
                    />
                    <FormInput
                      name="company"
                      label="Company Name"
                      icon={<BuildingOfficeIcon className="h-5 w-5 text-gray-400" />}
                      placeholder="ACME Logistics"
                    />
                  </div>

                  {/* Second Column */}
                  <div>
                    <FormInput
                      name="email"
                      label="Email Address"
                      icon={<EnvelopeIcon className="h-5 w-5 text-gray-400" />}
                      type="email"
                      placeholder="your@email.com"
                    />
                    <FormInput
                      name="phone"
                      label="Phone Number"
                      icon={<PhoneIcon className="h-5 w-5 text-gray-400" />}
                      type="tel"
                      placeholder="1234567890"
                    />
                    <FormInput
                      name="password"
                      label="Password"
                      icon={<LockClosedIcon className="h-5 w-5 text-gray-400" />}
                      type="password"
                      placeholder="••••••••"
                    />
                    <FormInput
                      name="confirmPassword"
                      label="Confirm Password"
                      icon={<LockClosedIcon className="h-5 w-5 text-gray-400" />}
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>

                  {/* Full width terms checkbox */}
                  <div className="md:col-span-2">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="terms"
                          name="terms"
                          type="checkbox"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          checked={formik.values.terms}
                          className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor="terms" className="font-medium text-gray-700">
                          I agree to the{' '}
                          <Link href="/terms" className="text-blue-600 hover:text-blue-500">
                            Terms of Service
                          </Link>{' '}
                          and{' '}
                          <Link href="/privacy" className="text-blue-600 hover:text-blue-500">
                            Privacy Policy
                          </Link>
                        </label>
                        {formik.touched.terms && formik.errors.terms ? (
                          <p className="mt-1 text-sm text-red-600">{formik.errors.terms}</p>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all ${
                        isLoading ? 'opacity-80 cursor-not-allowed' : ''
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <ArrowPathIcon className="animate-spin h-5 w-5 mr-2" />
                          Creating Account...
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </div>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                  Already have an account?{' '}
                  <Link href="/auth" className="font-medium text-blue-600 hover:text-blue-500">
                    Sign in here
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Logistics Dashboard. All rights reserved.
        </div>
      </div>
    </div>
  );
}