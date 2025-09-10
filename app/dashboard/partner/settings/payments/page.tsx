// "use client";
// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";
// import "react-toastify/dist/ReactToastify.css";
// import { ReusableForm } from "@/components/ReusableForm";
// import { useApi } from "@/lib/hooks/api-hooks";
// import { myRoutes } from "@/utils/routes";
// import AlertService from "@/lib/alert.service";

// // Types based on your Prisma model
// type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED";
// type TransactionType = "REQUEST_PAYMENT" | "WITHDRAW" | "TRANSFER";
// type UserPaymentInformationStatus = "ACTIVE" | "INACTIVE" | "BLOCKED";

// interface PaymentProvider {
//   id: number;
//   name: string;
//   logo?: string;
//   serviceCharge?: number;
//   providerCharge?: number;
//   paymentApi?: string;
//   isActive: boolean;
//   createdAt: Date;
//   updatedAt: Date;
// }

// interface UserPaymentInformation {
//   id: number;
//   userId: string;
//   paymentProviderId: number;
//   serviceCharge?: number;
//   account?: string;
//   password: number;
//   oldBalance?: number;
//   balance: number;
//   status: UserPaymentInformationStatus;
//   createdAt: Date;
//   updatedAt: Date;
//   paymentProvider: PaymentProvider;
// }

// interface Transaction {
//   id: number;
//   transactionId: string;
//   userPaymentInformationId: number;
//   userId?: string;
//   account?: string;
//   service?: string;
//   amount: number;
//   serviceCharges?: number;
//   providerCharges?: number;
//   balance?: number;
//   transactionType: TransactionType;
//   referenceId?: string;
//   paymentStatus: PaymentStatus;
//   currency?: string;
//   createdAt: Date;
//   updatedAt: Date;
// }

// // Sample data matching your Prisma schema
// const paymentProviders: PaymentProvider[] = [
//   {
//     id: 1,
//     name: "MTN Mobile Money",
//     logo: "/placeholder.svg?height=40&width=40",
//     serviceCharge: 0.5,
//     providerCharge: 0.3,
//     paymentApi: "https://api.mtn.com/v1/payments",
//     isActive: true,
//     createdAt: new Date("2023-01-15"),
//     updatedAt: new Date("2023-06-20"),
//   },
//   {
//     id: 2,
//     name: "Airtel Money",
//     logo: "/placeholder.svg?height=40&width=40",
//     serviceCharge: 0.6,
//     providerCharge: 0.4,
//     paymentApi: "https://api.airtel.com/v1/payments",
//     isActive: true,
//     createdAt: new Date("2023-02-10"),
//     updatedAt: new Date("2023-07-15"),
//   },
//   {
//     id: 3,
//     name: "Bank of Kigali",
//     logo: "/placeholder.svg?height=40&width=40",
//     serviceCharge: 1.0,
//     providerCharge: 0.5,
//     paymentApi: "https://api.bk.rw/v1/payments",
//     isActive: true,
//     createdAt: new Date("2023-03-05"),
//     updatedAt: new Date("2023-08-12"),
//   },
//   {
//     id: 4,
//     name: "Equity Bank",
//     logo: "/placeholder.svg?height=40&width=40",
//     serviceCharge: 1.2,
//     providerCharge: 0.6,
//     isActive: false,
//     createdAt: new Date("2023-04-18"),
//     updatedAt: new Date("2023-09-22"),
//   },
// ];

// const paymentMethods: UserPaymentInformation[] = [
//   {
//     id: 1,
//     userId: "user-12345",
//     paymentProviderId: 1,
//     serviceCharge: 0.5,
//     account: "0781495385",
//     password: 1234,
//     oldBalance: 150000,
//     balance: 175200,
//     status: "ACTIVE",
//     createdAt: new Date("2023-05-10"),
//     updatedAt: new Date("2023-10-25"),
//     paymentProvider: paymentProviders[0],
//   },
//   {
//     id: 2,
//     userId: "user-12345",
//     paymentProviderId: 2,
//     serviceCharge: 0.6,
//     account: "0739876543",
//     password: 5678,
//     oldBalance: 50000,
//     balance: 75200,
//     status: "ACTIVE",
//     createdAt: new Date("2023-06-15"),
//     updatedAt: new Date("2023-11-05"),
//     paymentProvider: paymentProviders[1],
//   },
// ];

// const transactions: Transaction[] = [
//   {
//     id: 1,
//     transactionId: "TXN-2023-001",
//     userPaymentInformationId: 1,
//     userId: "user-12345",
//     account: "0781495385",
//     service: "Order Payment",
//     amount: 25000,
//     serviceCharges: 125,
//     providerCharges: 75,
//     balance: 175200,
//     transactionType: "REQUEST_PAYMENT",
//     referenceId: "ORD-2023-000001",
//     paymentStatus: "SUCCESS",
//     currency: "RWF",
//     createdAt: new Date("2023-10-20T09:30:00"),
//     updatedAt: new Date("2023-10-20T09:30:00"),
//   },
//   {
//     id: 2,
//     transactionId: "TXN-2023-002",
//     userPaymentInformationId: 1,
//     userId: "user-12345",
//     account: "0781495385",
//     service: "Withdrawal",
//     amount: 50000,
//     serviceCharges: 250,
//     providerCharges: 150,
//     balance: 125200,
//     transactionType: "WITHDRAW",
//     referenceId: "WTH-2023-000045",
//     paymentStatus: "SUCCESS",
//     currency: "RWF",
//     createdAt: new Date("2023-10-18T14:22:00"),
//     updatedAt: new Date("2023-10-18T14:22:00"),
//   },
//   {
//     id: 3,
//     transactionId: "TXN-2023-003",
//     userPaymentInformationId: 2,
//     userId: "user-12345",
//     account: "0739876543",
//     service: "Order Payment",
//     amount: 15200,
//     serviceCharges: 91.2,
//     providerCharges: 60.8,
//     balance: 75200,
//     transactionType: "REQUEST_PAYMENT",
//     referenceId: "ORD-2023-000078",
//     paymentStatus: "SUCCESS",
//     currency: "RWF",
//     createdAt: new Date("2023-10-15T11:05:00"),
//     updatedAt: new Date("2023-10-15T11:05:00"),
//   },
//   {
//     id: 4,
//     transactionId: "TXN-2023-004",
//     userPaymentInformationId: 1,
//     userId: "user-12345",
//     account: "0781495385",
//     service: "Fund Transfer",
//     amount: 10000,
//     serviceCharges: 50,
//     providerCharges: 30,
//     balance: 115200,
//     transactionType: "TRANSFER",
//     referenceId: "TRF-2023-000112",
//     paymentStatus: "FAILED",
//     currency: "RWF",
//     createdAt: new Date("2023-10-10T16:40:00"),
//     updatedAt: new Date("2023-10-10T16:45:00"),
//   },
//   {
//     id: 5,
//     transactionId: "TXN-2023-005",
//     userPaymentInformationId: 1,
//     userId: "user-12345",
//     account: "0781495385",
//     service: "Order Payment",
//     amount: 45000,
//     serviceCharges: 225,
//     providerCharges: 135,
//     balance: 160200,
//     transactionType: "REQUEST_PAYMENT",
//     referenceId: "ORD-2023-000056",
//     paymentStatus: "PENDING",
//     currency: "RWF",
//     createdAt: new Date("2023-10-05T10:15:00"),
//     updatedAt: new Date("2023-10-05T10:15:00"),
//   },
// ];

// const PaymentSettingsPage: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<"providers" | "transactions" | "methods">("methods");
//   const [selectedProvider, setSelectedProvider] = useState<PaymentProvider | null>(null);
//   const [showAddMethod, setShowAddMethod] = useState(false);

//   const { useApiQuery, useApiPost, queryClient } = useApi();
  
//   // Fetch user payment information
//   // const { data: paymentMethods, isLoading: loadingMethods } = useApiQuery<UserPaymentInformation[]>(
//   //   ['user-payment-methods'],
//   //   myRoutes.get.user_payments.get_all_user_payment_methods
//   // );

//   // Fetch payment providers
//   // const { data: paymentProviders, isLoading: loadingProviders } = useApiQuery<PaymentProvider[]>(
//   //   ['payment-providers'],
//   //   myRoutes.get.user_payments.payment_providers
//   // );

//   // // Fetch transactions
//   // const { data: transactions, isLoading: loadingTransactions } = useApiQuery<Transaction[]>(
//   //   ['user-transactions'],
//   //   myRoutes.get.user_payments.user_transactions
//   // );

//   const { mutateAsync: addPaymentMethod } = useApiPost(
//     ['add-payment-method'],
//     myRoutes.post.user_payments.add_payment_method,
//     {
//       onSuccess(data) {
//         queryClient.invalidateQueries({ queryKey: ['user-payment-methods'] });
//         AlertService.success('Payment method added successfully');
//         setShowAddMethod(false);
//         setSelectedProvider(null);
//       },
//       onError(err) {
//         toast.error(err?.fullMessage || err?.message || 'There was an error adding payment method');
//       }
//     }
//   );

//   const { mutateAsync: updatePaymentMethod } = useApiPost(
//     ['update-payment-method'],
//     myRoutes.post.user_payments.update_payment_method,
//     {
//       onSuccess(data) {
//         queryClient.invalidateQueries({ queryKey: ['user-payment-methods'] });
//         AlertService.success('Payment method updated successfully');
//       },
//       onError(err) {
//         toast.error(err?.fullMessage || err?.message || 'There was an error updating payment method');
//       }
//     }
//   );

//   const handleAddPaymentMethod = async (values: any) => {
//     try {
//       toast.loading('Adding payment method...', { id: 'add-payment-method' });
//       await addPaymentMethod({
//         ...values,
//         paymentProviderId: selectedProvider?.id
//       });
//     } catch (err) {
//       console.log(err);
//     } finally {
//       toast.dismiss('add-payment-method');
//     }
//   };

//   const handleUpdatePaymentMethod = async (values: any, methodId: number) => {
//     try {
//       toast.loading('Updating payment method...', { id: 'update-payment-method' });
//       await updatePaymentMethod({
//         ...values,
//         id: methodId
//       });
//     } catch (err) {
//       console.log(err);
//     } finally {
//       toast.dismiss('update-payment-method');
//     }
//   };

//   const formatCurrency = (amount: number | undefined, currency: string = 'RWF') => {
//     if (amount === undefined) return '-';
//     return new Intl.NumberFormat('en-RW', {
//       style: 'currency',
//       currency: currency,
//       minimumFractionDigits: 0
//     }).format(amount);
//   };

//   const formatDate = (date: Date | string) => {
//     return new Date(date).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   // if (loadingMethods || loadingProviders || loadingTransactions) {
//   //   return (
//   //     <div className="flex items-center justify-center min-h-screen">
//   //       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//   //     </div>
//   //   );
//   // }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto">
//         <div className="bg-white shadow rounded-lg overflow-hidden">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-8 text-white">
//             <div className="flex flex-col md:flex-row items-center justify-between">
//               <div>
//                 <h1 className="text-2xl font-bold">Payment Settings</h1>
//                 <p className="text-blue-100 mt-2">Manage your payment methods and transaction history</p>
//               </div>
//               <div className="mt-4 md:mt-0">
//                 <div className="bg-blue-700 bg-opacity-50 rounded-lg px-4 py-2">
//                   <p className="text-sm font-medium">Total Balance</p>
//                   <p className="font-semibold text-xl">
//                     {formatCurrency(paymentMethods?.reduce((total, method) => total + (method.balance || 0), 0))}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Navigation Tabs */}
//           <div className="border-b border-gray-200">
//             <nav className="flex -mb-px">
//               <button
//                 onClick={() => setActiveTab("methods")}
//                 className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
//                   activeTab === "methods"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                 }`}
//               >
//                 Payment Methods
//               </button>
//               <button
//                 onClick={() => setActiveTab("transactions")}
//                 className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
//                   activeTab === "transactions"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                 }`}
//               >
//                 Transactions
//               </button>
//               <button
//                 onClick={() => setActiveTab("providers")}
//                 className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
//                   activeTab === "providers"
//                     ? "border-blue-500 text-blue-600"
//                     : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                 }`}
//               >
//                 Payment Providers
//               </button>
//             </nav>
//           </div>

//           {/* Tab Content */}
//           <div className="p-6">
//             {/* Payment Methods Tab */}
//             {activeTab === "methods" && (
//               <div>
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-xl font-bold text-gray-800">Payment Methods</h2>
//                   <button
//                     onClick={() => setShowAddMethod(true)}
//                     className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
//                   >
//                     Add Payment Method
//                   </button>
//                 </div>

//                 {showAddMethod ? (
//                   <div className="bg-gray-50 p-6 rounded-lg mb-6">
//                     <div className="flex justify-between items-center mb-4">
//                       <h3 className="text-lg font-medium text-gray-900">Add New Payment Method</h3>
//                       <button
//                         onClick={() => {
//                           setShowAddMethod(false);
//                           setSelectedProvider(null);
//                         }}
//                         className="text-gray-500 hover:text-gray-700"
//                       >
//                         Cancel
//                       </button>
//                     </div>

//                     {!selectedProvider ? (
//                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                         {paymentProviders?.filter(provider => provider.isActive).map(provider => (
//                           <div
//                             key={provider.id}
//                             className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md cursor-pointer transition-all"
//                             onClick={() => setSelectedProvider(provider)}
//                           >
//                             <div className="flex items-center mb-3">
//                               {provider.logo && (
//                                 <img src={provider.logo} alt={provider.name} className="h-8 w-8 mr-2" />
//                               )}
//                               <h4 className="font-medium">{provider.name}</h4>
//                             </div>
//                             <p className="text-sm text-gray-500 mb-2">
//                               Service Charge: {provider.serviceCharge || 0}%
//                             </p>
//                             <p className="text-xs text-gray-400">
//                               {provider.paymentApi ? "Integrated API" : "Manual processing"}
//                             </p>
//                           </div>
//                         ))}
//                       </div>
//                     ) : (
//                       <ReusableForm
//                       initialValues={
//                         {
//                             account: "",
//                             password: ""
//                         }
//                       }
//                         fields={[
//                           {
//                             name: "account",
//                             label: "Account Number",
//                             type: "text",
//                             required: true,
//                             placeholder: "Enter your account number"
//                           },
//                           {
//                             name: "password",
//                             label: "Security PIN",
//                             type: "password",
//                             required: true,
//                             placeholder: "Create a 4-digit PIN",
//                             max: 4,
//                             explanation: "PIN must be exactly 4 digits"

//                             // pattern: "^[0-9]{4}$",
//                             // validationMessage: ""
//                           }
//                         ]}
//                         onSubmit={handleAddPaymentMethod}
//                         submitButtonText={`Add ${selectedProvider.name} Account`}
//                         size="full"
//                       />
//                     )}
//                   </div>
//                 ) : null}

//                 <div className="space-y-4">
//                   {paymentMethods && paymentMethods.length > 0 ? (
//                     paymentMethods.map(method => (
//                       <div key={method.id} className="border border-gray-200 rounded-lg p-4">
//                         <div className="flex justify-between items-start">
//                           <div className="flex items-center">
//                             {method.paymentProvider.logo && (
//                               <img 
//                                 src={method.paymentProvider.logo} 
//                                 alt={method.paymentProvider.name} 
//                                 className="h-10 w-10 mr-3" 
//                               />
//                             )}
//                             <div>
//                               <h4 className="font-medium">{method.paymentProvider.name}</h4>
//                               <p className="text-sm text-gray-500">
//                                 Account: {method.account || 'Not specified'}
//                               </p>
//                               <p className="text-sm text-gray-500">
//                                 Status: <span className={`capitalize ${method.status === 'ACTIVE' ? 'text-green-600' : 'text-red-600'}`}>
//                                   {method.status.toLowerCase()}
//                                 </span>
//                               </p>
//                             </div>
//                           </div>
//                           <div className="text-right">
//                             <p className="font-semibold text-lg">{formatCurrency(method.balance)}</p>
//                             <p className="text-sm text-gray-500">Updated: {formatDate(method.updatedAt)}</p>
//                           </div>
//                         </div>
//                         <div className="mt-4 flex space-x-2">
//                           <button
//                             onClick={() => {
//                               // Implement edit functionality
//                             }}
//                             className="px-3 py-1 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//                           >
//                             Edit
//                           </button>
//                           <button
//                             onClick={() => {
//                               // Implement deactivate functionality
//                             }}
//                             className="px-3 py-1 text-sm border border-red-300 rounded-md text-red-700 hover:bg-red-50"
//                           >
//                             {method.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
//                           </button>
//                         </div>
//                       </div>
//                     ))
//                   ) : (
//                     <div className="text-center py-8">
//                       <div className="text-gray-400 mb-4">
//                         <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
//                         </svg>
//                       </div>
//                       <h3 className="text-lg font-medium text-gray-900 mb-1">No payment methods</h3>
//                       <p className="text-gray-500">Get started by adding your first payment method.</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Transactions Tab */}
//             {activeTab === "transactions" && (
//               <div>
//                 <h2 className="text-xl font-bold text-gray-800 mb-6">Transaction History</h2>
                
//                 <div className="bg-white shadow overflow-hidden sm:rounded-lg">
//                   {transactions && transactions.length > 0 ? (
//                     <table className="min-w-full divide-y divide-gray-200">
//                       <thead className="bg-gray-50">
//                         <tr>
//                           <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Date
//                           </th>
//                           <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Type
//                           </th>
//                           <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Description
//                           </th>
//                           <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Amount
//                           </th>
//                           <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Status
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody className="bg-white divide-y divide-gray-200">
//                         {transactions.map((transaction) => (
//                           <tr key={transaction.id}>
//                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                               {formatDate(transaction.createdAt)}
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
//                               {transaction.transactionType.toLowerCase().replace(/_/g, ' ')}
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                               {transaction.service || 'N/A'}
//                               {transaction.referenceId && (
//                                 <div className="text-xs text-gray-500">Ref: {transaction.referenceId}</div>
//                               )}
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                               <span className={transaction.transactionType === 'WITHDRAW' ? 'text-red-600' : 'text-green-600'}>
//                                 {transaction.transactionType === 'WITHDRAW' ? '-' : '+'}{formatCurrency(transaction.amount, transaction.currency)}
//                               </span>
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap">
//                               <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                                 transaction.paymentStatus === 'SUCCESS' 
//                                   ? 'bg-green-100 text-green-800'
//                                   : transaction.paymentStatus === 'PENDING'
//                                   ? 'bg-yellow-100 text-yellow-800'
//                                   : 'bg-red-100 text-red-800'
//                               }`}>
//                                 {transaction.paymentStatus.toLowerCase()}
//                               </span>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   ) : (
//                     <div className="text-center py-8">
//                       <div className="text-gray-400 mb-4">
//                         <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                       <h3 className="text-lg font-medium text-gray-900 mb-1">No transactions yet</h3>
//                       <p className="text-gray-500">Your transaction history will appear here.</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Payment Providers Tab */}
//             {activeTab === "providers" && (
//               <div>
//                 <h2 className="text-xl font-bold text-gray-800 mb-6">Available Payment Providers</h2>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {paymentProviders?.map(provider => (
//                     <div key={provider.id} className="border border-gray-200 rounded-lg p-6">
//                       <div className="flex items-center mb-4">
//                         {provider.logo && (
//                           <img src={provider.logo} alt={provider.name} className="h-12 w-12 mr-3" />
//                         )}
//                         <h3 className="text-lg font-medium">{provider.name}</h3>
//                       </div>
                      
//                       <div className="space-y-2 text-sm text-gray-600 mb-4">
//                         <div className="flex justify-between">
//                           <span>Service Charge:</span>
//                           <span>{provider.serviceCharge || 0}%</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Provider Charge:</span>
//                           <span>{provider.providerCharge || 0}%</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Status:</span>
//                           <span className={provider.isActive ? "text-green-600" : "text-red-600"}>
//                             {provider.isActive ? "Active" : "Inactive"}
//                           </span>
//                         </div>
//                       </div>
                      
//                       <button
//                         onClick={() => {
//                           setActiveTab("methods");
//                           setSelectedProvider(provider);
//                           setShowAddMethod(true);
//                         }}
//                         disabled={!provider.isActive}
//                         className={`w-full px-4 py-2 rounded-md text-sm font-medium ${
//                           provider.isActive
//                             ? "bg-blue-600 text-white hover:bg-blue-700"
//                             : "bg-gray-200 text-gray-500 cursor-not-allowed"
//                         }`}
//                       >
//                         {provider.isActive ? "Connect Account" : "Temporarily Unavailable"}
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PaymentSettingsPage;





"use client";
import React, { useState } from "react";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { ReusableForm } from "@/components/ReusableForm";
import { useApi } from "@/lib/hooks/api-hooks";
import { myRoutes } from "@/utils/routes";
import AlertService from "@/lib/alert.service";
import { formatCurrency } from "@/utils/resources";

// Types based on your Prisma model
type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED";
type TransactionType = "REQUEST_PAYMENT" | "WITHDRAW" | "TRANSFER";
type UserPaymentInformationStatus = "ACTIVE" | "INACTIVE" | "BLOCKED";

interface PaymentProvider {
  id: number;
  name: string;
  logo?: string;
  serviceCharge?: number;
  providerCharge?: number;
  paymentApi?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface UserPaymentInformation {
  id: number;
  userId: string;
  paymentProviderId: number;
  serviceCharge?: number;
  account?: string;
  password: number;
  oldBalance?: number;
  balance: number;
  status: UserPaymentInformationStatus;
  createdAt: Date;
  updatedAt: Date;
  paymentProvider: PaymentProvider;
}

interface Transaction {
  id: number;
  transactionId: string;
  userPaymentInformationId: number;
  userId?: string;
  account?: string;
  service?: string;
  amount: number;
  serviceCharges?: number;
  providerCharges?: number;
  balance?: number;
  transactionType: TransactionType;
  referenceId?: string;
  paymentStatus: PaymentStatus;
  currency?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Usertransaction {
  data: Transaction[];
}

const PaymentSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"transactions" | "methods">("methods");
  const [selectedProvider, setSelectedProvider] = useState<PaymentProvider | null>(null);
  const [showAddMethod, setShowAddMethod] = useState(false);

  const { useApiQuery, useApiPost, queryClient } = useApi();

  // fetch all payment providers
  const {data: paymentProviders, isLoading: loadingProviders} = useApiQuery<PaymentProvider[]>(
    ['payment-providers'],
    myRoutes.get.admin_payments.get_all_providers
  );
  interface userPInfo {
    data: UserPaymentInformation[];
  }

  // Fetch user payment information
  const { data: paymentMethods, isLoading: loadingMethods } = useApiQuery<userPInfo>(
    ['user-payment-methods'],
    myRoutes.get.user_payments.get_all_user_payment_methods
  );



  // Fetch transactions
  const { data: transactions, isLoading: loadingTransactions } = useApiQuery<Usertransaction>(
    ['partner-transactions'],
    myRoutes.get.user_payments.partner_transactions
  );

  const { mutateAsync: addPaymentMethod } = useApiPost(
    ['add-payment-method'],
    myRoutes.post.user_payments.add_payment_method,
    {
      onSuccess(data) {
        queryClient.invalidateQueries({ queryKey: ['user-payment-methods'] });
        AlertService.success('Payment method added successfully');
        setShowAddMethod(false);
        setSelectedProvider(null);
      },
      onError(err) {
        toast.error(err?.fullMessage || err?.message || 'There was an error adding payment method');
      }
    }
  );

  const { mutateAsync: updatePaymentMethod } = useApiPost(
    ['update-payment-method'],
    myRoutes.post.user_payments.update_payment_method,
    {
      onSuccess(data) {
        queryClient.invalidateQueries({ queryKey: ['user-payment-methods'] });
        AlertService.success('Payment method updated successfully');
      },
      onError(err) {
        toast.error(err?.fullMessage || err?.message || 'There was an error updating payment method');
      }
    }
  );

  const handleAddPaymentMethod = async (values: any) => {
    try {
      toast.loading('Adding payment method...', { id: 'add-payment-method' });
      await addPaymentMethod({
        ...values,
        paymentProviderId: selectedProvider?.id
      });
    } catch (err) {
      console.log(err);
    } finally {
      toast.dismiss('add-payment-method');
    }
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-8 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Payment Settings</h1>
                <p className="text-blue-100 mt-2">Manage your payment methods and transaction history</p>
              </div>
              <div className="mt-4 md:mt-0">
                <div className="bg-blue-700 bg-opacity-50 rounded-lg px-4 py-2">
                  <p className="text-sm font-medium">Total Balance</p>
                  <p className="font-semibold text-xl">
                    {formatCurrency(paymentMethods?.data?.reduce((total, method) => Number(total) + (Number(method.balance) || 0), 0))}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab("methods")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "methods"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Payment Methods
              </button>
              <button
                onClick={() => setActiveTab("transactions")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "transactions"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Transactions
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Payment Methods Tab */}
            {activeTab === "methods" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">Payment Methods</h2>
                  <button
                    onClick={() => setShowAddMethod(true)}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Add Payment Method
                  </button>
                </div>

                {showAddMethod ? (
                  <div className="bg-gray-50 p-6 rounded-lg mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Add New Payment Method</h3>
                      <button
                        onClick={() => {
                          setShowAddMethod(false);
                          setSelectedProvider(null);
                        }}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        Cancel
                      </button>
                    </div>

                    {!selectedProvider ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {paymentProviders?.filter(provider => provider.isActive).map(provider => (
                          <div
                            key={provider.id}
                            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md cursor-pointer transition-all"
                            onClick={() => setSelectedProvider(provider)}
                          >
                            <div className="flex items-center mb-3">
                              {provider.logo && (
                                <img src={provider.logo} alt={provider.name} className="h-8 w-8 mr-2" />
                              )}
                              <h4 className="font-medium">{provider.name}</h4>
                            </div>
                            <p className="text-sm text-gray-500 mb-2">
                              Service Charge: {provider.serviceCharge || 0}%
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ReusableForm
                        initialValues={{
                          account: "",
                          password: ""
                        }}
                        fields={[
                          {
                            name: "account",
                            label: "Account Number",
                            type: "text",
                            required: true,
                            placeholder: "Enter your account number",
                            min: selectedProvider.name.toLocaleLowerCase() === "mtn" || selectedProvider.name.toLocaleLowerCase() === "airtel" ? 10 : 0,
                          },
                          {
                            name: "password",
                            label: "Security PIN",
                            type: "password",
                            required: true,
                            placeholder: "Create a 4-digit PIN",
                            max: 4,
                            min: 4,
                            explanation: "PIN must be exactly 4 digits"
                          }
                        ]}
                        onSubmit={handleAddPaymentMethod}
                        submitButtonText={`Add ${selectedProvider.name} Account`}
                        size="full"
                      />
                    )}
                  </div>
                ) : null}

                <div className="space-y-4">
                  {paymentMethods && paymentMethods.data.length > 0 ? (
                    paymentMethods.data.map(method => (
                      <div key={method.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center">
                            {method.paymentProvider.logo && (
                              <img 
                                src={method.paymentProvider.logo} 
                                alt={method.paymentProvider.name} 
                                className="h-10 w-10 mr-3" 
                              />
                            )}
                            <div>
                              <h4 className="font-medium">{method.paymentProvider.name}</h4>
                              <p className="text-sm text-gray-500">
                                Account: {method.account || 'Not specified'}
                              </p>
                              <p className="text-sm text-gray-500">
                                Status: <span className={`capitalize ${method.status === 'ACTIVE' ? 'text-green-600' : 'text-red-600'}`}>
                                  {method.status.toLowerCase()}
                                </span>
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-lg">{formatCurrency(method.balance)}</p>
                            <p className="text-sm text-gray-500">Updated: {formatDate(method.updatedAt)}</p>
                          </div>
                        </div>
                        <div className="mt-4 flex space-x-2">
                          <button
                            className="px-3 py-1 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                          >
                            View Details
                          </button>
                          <button
                            className="px-3 py-1 text-sm border border-red-300 rounded-md text-red-700 hover:bg-red-50"
                          >
                            {method.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-gray-400 mb-4">
                        <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">No payment methods</h3>
                      <p className="text-gray-500">Get started by adding your first payment method.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Transactions Tab */}
            {activeTab === "transactions" && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6">Transaction History</h2>
                
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  {transactions && transactions.data.length > 0 ? (
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Description
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {transactions.data.map((transaction) => (
                          <tr key={transaction.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {formatDate(transaction.createdAt)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                              {transaction.transactionType.toLowerCase().replace(/_/g, ' ')}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {transaction.service || 'N/A'}
                              {transaction.referenceId && (
                                <div className="text-xs text-gray-500">Ref: {transaction.referenceId}</div>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <span className={transaction.transactionType === 'WITHDRAW' ? 'text-red-600' : 'text-green-600'}>
                                {transaction.transactionType === 'WITHDRAW' ? '-' : '+'}{formatCurrency(transaction.amount, transaction.currency)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                transaction.paymentStatus === 'SUCCESS' 
                                  ? 'bg-green-100 text-green-800'
                                  : transaction.paymentStatus === 'PENDING'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {transaction.paymentStatus.toLowerCase()}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-gray-400 mb-4">
                        <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">No transactions yet</h3>
                      <p className="text-gray-500">Your transaction history will appear here.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSettingsPage;