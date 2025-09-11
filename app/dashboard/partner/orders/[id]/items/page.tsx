"use client";
import { ReusableForm } from "@/components/ReusableForm"; // Adjust path as needed
import { ArrowLeftIcon, XCircleIcon } from "@heroicons/react/24/outline"; // Import XCircleIcon for remove
import Link from "next/link";
import React, { useState, useEffect } from "react"; // Import useEffect
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {useRouter} from 'next/navigation';
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { useApi } from "@/lib/hooks/api-hooks"; // Adjust path as needed
import { useAuth } from "@/context/AuthContext";
import { myRoutes } from "@/utils/routes";
import Invoice from "@/components/Invoice";
import { paymentMethods } from "@/utils/u_status";
import AlertService from "@/lib/alert.service";
import Modal from "@/components/Modal";
import useModal from "@/hooks/useModal";
import { Alert, AlertColor, AlertVariant } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
// --- Type Definitions for Form and Items ---
interface PackageFormValues {
  packageTypeId: string;
  packageName: string;
  priceRuleId: string;
  packagePicture: File | null; // Changed to File | null for single file
  quantity: number | ""; // Allow empty string for initial value, then expect number
  weight: number | string;
  length: number | "";
  width: number | string;
  height: number | string;
  notes: string;
}

export default function UsersPage() {
  const { user } = useAuth();
  const orderId = useParams()?.id!;
 const router = useRouter();
 const {isOpen, closeModal, openModal} = useModal();
 const {isOpen: isInvoiceOpen, closeModal: closeInvoiceModal, openModal: openInvoiceModal} = useModal();
  const formRef = React.useRef<{ resetForm: () => void }>(null);
  // Get the order ID from the URL parameters
  const { useApiPost, useApiQuery, useApiDelete, queryClient, api } = useApi(); // Custom hook for API calls
  const [selectedPackagePricing, setSelectedPackagePricing] = useState<
    PricingPackage[] | null
  >(null);
  // Initial values for the form (important for resetting)
  const initialFormValues: PackageFormValues = {
    packageTypeId: "",
    packageName: "",
    packagePicture: null, // Initial file input as null
    quantity: "",
    length: "",
    height: "",
    priceRuleId: "",
    width: "",
    weight: "",
    notes: "",
  };

  // State to control initial values for form reset
  const [currentFormValues, setCurrentFormValues] =
    useState<PackageFormValues>(initialFormValues);

  const { mutateAsync, isPending } = useApiPost(
    ["order-item"],
    `/order-item/${orderId}`,

    {
      onSuccess: () => {
        toast.success("Item added successfully!");
        queryClient.invalidateQueries({ queryKey: ["order-item"] });
        // Force a new object reference
        formRef.current?.resetForm();
      },
      onError: (error) => {
        toast.error(
          error.message ||
            error.fullMessage ||
            "Failed to add item. Please try again."
        );
        console.error("Error adding item:", error);
      },
    }
  );
  // get all orderItem
  const { data: orderItems, isLoading } = useApiQuery(
    ["order-item"],
    `/order-item/${orderId}`
  );

  // Clean up Blob URLs when component unmounts or items change
  const resetFormAndAdd = async (values: PackageFormValues) => {
    const formData = new FormData();

    // Append all fields (numbers will be strings in FormData)
    formData.append("packageTypeId", values.packageTypeId);
    formData.append("packageName", values.packageName);
    if (values.quantity)
      formData.append("quantity", values.quantity.toString());
    if (values.height) formData.append("height", values?.height.toString());
    if (values.width) formData.append("width", values?.width.toString());
    if (values.weight) formData.append("weight", values?.weight.toString());
    if (selectedPackagePricing)
      formData.append("priceRuleId", selectedPackagePricing[0]?.id.toString());
    if (selectedPackagePricing)
      formData.append(
        "pricingMethod",
        selectedPackagePricing[0]?.pricingMethod.toString()
      );
    // Optional fields
    if (values.length) formData.append("length", values.length.toString());
    if (values.notes) formData.append("notes", values.notes);

    // Handle packagePicture
    if (values.packagePicture) {
      formData.append("packagePicture", values.packagePicture);
    }
    try {
      await mutateAsync(formData);
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };
  const { mutate: deleteIem } = useApiDelete(["order-item"], `/order-item`, {
    onSuccess: () => {
      toast.success("Item deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["order-item"] });
    },
    onError: (error) => {
      toast.error(
        error.message ||
          error.fullMessage ||
          "Failed to delete item. Please try again."
      );
      console.error("Error deleting item:", error);
    },
  });
  const handleRemoveItem = (id: string) => {
    deleteIem({ id: id });
  };

  // get all package type by order id
  const { data: packageTypes, isLoading: isLoadingPackageTypes } = useApiQuery<
    PackageType[]
  >(
    ["package-type-by-order"],
    `${myRoutes?.get?.pachageType.all_active_package_type_order}/${orderId}`
  );



    const PaymentSchema = Yup.object().shape({
      paymentMethod: Yup.string().required("Payment method is required"),
      phoneNumber: Yup.string().when("paymentMethod", {
        is: "MOBILE_MONEY",
        then: (schema) =>
          schema
            .required("Phone number is required")
            .matches(/^07\d{8}$/, "Enter a valid Rwandan phone number"),
        otherwise: (schema) => schema.notRequired(),
      }),
      bankAccount: Yup.string().when("paymentMethod", {
        is: "BANK_TRANSFER",
        then: (schema) =>
          schema
            .required("Bank account is required")
            .min(6, "Bank account must be at least 6 digits"),
        otherwise: (schema) => schema.notRequired(),
      }),
      cardNumber: Yup.string().when("paymentMethod", {
        is: "CARD",
        then: (schema) =>
          schema
            .required("Card number is required")
            .matches(/^\d{16}$/, "Card number must be 16 digits"),
        otherwise: (schema) => schema.notRequired(),
      }),
      cardExpiry: Yup.string().when("paymentMethod", {
        is: "CARD",
        then: (schema) =>
          schema
            .required("Expiry date is required")
            .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Format MM/YY"),
        otherwise: (schema) => schema.notRequired(),
      }),
      cardCVC: Yup.string().when("paymentMethod", {
        is: "CARD",
        then: (schema) =>
          schema
            .required("CVC is required")
            .matches(/^\d{3,4}$/, "CVC must be 3 or 4 digits"),
        otherwise: (schema) => schema.notRequired(),
      }),
    });
  
    function PaymentForm({ onSubmit }: { onSubmit: (values: any) => void }) {
      return (
        <Formik
          initialValues={{
            paymentMethod: "",
            phoneNumber: "",
            bankAccount: "",
            cardNumber: "",
            cardExpiry: "",
            cardCVC: "",
          }}
          validationSchema={PaymentSchema}
          onSubmit={onSubmit}
        >
          {({ values }) => (
            <Form className="space-y-6 bg-white p-8 rounded-xl shadow-lg max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Payment Details
              </h2>
  
              {/* Payment Method */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Payment Method
                </label>
                <Field
                  as="select"
                  name="paymentMethod"
                  className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm"
                >
                  <option value="">Select payment method</option>
                  {paymentMethods.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="paymentMethod"
                  component="div"
                  className="text-red-500 text-xs mt-1 pl-1"
                />
              </div>
  
              {/* Mobile Money */}
              {values.paymentMethod === "mobile_money" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-500">
                      +250
                    </span>
                    <Field
                      name="phoneNumber"
                      type="text"
                      placeholder="7xxxxxxxx"
                      className="w-full pl-14 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    />
                  </div>
                  <ErrorMessage
                    name="phoneNumber"
                    component="div"
                    className="text-red-500 text-xs mt-1 pl-1"
                  />
                </div>
              )}
  
              {/* Bank Transfer */}
              {values.paymentMethod === "bank" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Bank Account
                  </label>
                  <Field
                    name="bankAccount"
                    type="text"
                    placeholder="Enter bank account number"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  />
                  <ErrorMessage
                    name="bankAccount"
                    component="div"
                    className="text-red-500 text-xs mt-1 pl-1"
                  />
                </div>
              )}
  
              {/* Card Payment */}
              {values.paymentMethod === "card" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Card Number
                    </label>
                    <Field
                      name="cardNumber"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    />
                    <ErrorMessage
                      name="cardNumber"
                      component="div"
                      className="text-red-500 text-xs mt-1 pl-1"
                    />
                  </div>
  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Expiry (MM/YY)
                      </label>
                      <Field
                        name="cardExpiry"
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      />
                      <ErrorMessage
                        name="cardExpiry"
                        component="div"
                        className="text-red-500 text-xs mt-1 pl-1"
                      />
                    </div>
  
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        CVC
                      </label>
                      <Field
                        name="cardCVC"
                        type="text"
                        placeholder="•••"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      />
                      <ErrorMessage
                        name="cardCVC"
                        component="div"
                        className="text-red-500 text-xs mt-1 pl-1"
                      />
                    </div>
                  </div>
                </div>
              )}
  
              {/* Submit Button */}
              <button
                type="submit"
                disabled={isPayOrderPending}
                className={`w-full mt-6 px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors shadow-md ${
                  isPayOrderPending
                    ? "opacity-75 cursor-not-allowed"
                    : "cursor-pointer"
                }`}
              >
                {isPayOrderPending ? (
                  <div className="flex items-center justify-center space-x-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span>Processing...</span>
                  </div>
                ) : (
                  "Complete Payment"
                )}
              </button>
  
              <p className="text-xs text-gray-500 text-center mt-4">
                Your payment information is securely encrypted
              </p>
            </Form>
          )}
        </Formik>
      );
    }
  
    // handle payment
  
    const { mutateAsync: payOrder, isPending: isPayOrderPending } = useApiPost(
      ["orders"],
      `${myRoutes.post.orders.pay_order}/${orderId}`,
      {
        onSuccess: async (data) => {
          const result = AlertService.confirm({
            title: "Payment Successful",
            text: "Your order has been successfully paid.",
            icon: "success",
            confirmButtonText: "View Order",
          });
          // send sms
          // await api.post(`${myRoutes.post.sms.send_sms}`, {
          //   message: `Your order has been successfully paid.`,
          //   to: "+250736781948",
          // });
  
          if ((await result).isConfirmed) {
            queryClient.invalidateQueries({ queryKey: ["out-going-orders"] });
            router.push("/dashboard/partner/orders/out-going");
          }else{
            closeModal();
          }
        },
        onError: (error) => {
          AlertService.error(
            error?.fullMessage || error?.message || "Payment Failed"
          );
        },
      }
    );
  
  
  
    const { data: invoiceData} = useApiQuery(['order-invoice'], `${myRoutes.get.orders.get_invoice}/${orderId}`);
  
  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                Add Order Items
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <Link href="/dashboard/orders/new">
                <button
                  type="button"
                  className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                >
                  <ArrowLeftIcon className="w-5" /> Create&nbsp;Orders
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          {/* Main content grid: 2 columns for medium screens and up */}
          {
            (packageTypes as PackageType[])?.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side: Form for adding items */}
            <div className="lg:col-span-1">
              <ReusableForm<PackageFormValues>
                ref={formRef}
                formTitle="Add New Package Item"
                fields={[
                  {
                    name: "packageTypeId",
                    label: "Select Package Type",
                    type: "react-select",
                    isSearchable: true,
                    required: true,
                    isClearable: true,
                    options: packageTypes?.map((item) => {
                      return {
                        value: item.id,
                        label: item.name,
                      };
                    }),
                    colSpan: 2,
                    onChange(value) {
                      const selectedp = packageTypes?.find(
                        (item) => item.id === value
                      );
                      console.log(selectedp);
                      setSelectedPackagePricing(
                        (selectedp?.priceRules as PricingPackage[]) ?? null
                      );
                    },
                  },
                  {
                    name: "packageName",
                    label: "Package Name",
                    required: true,
                    colSpan: 1,
                  },

                  {
                    name: "packagePicture",
                    label: "Upload Package Picture",
                    type: "file",
                    accept: "image/*",
                    colSpan: 1,
                  },
                  ...(selectedPackagePricing &&
                  selectedPackagePricing[0]?.pricingMethod ===
                    "ITEM_COUNT_BASED"
                    ? [
                        {
                          name: "quantity",
                          label: "Enter Quantities",
                          type: "number" as const,
                          min: 1,
                          colSpan: 2 as const,
                          required: true,
                        },
                      ]
                    : []),
                  ...((selectedPackagePricing &&
                    (selectedPackagePricing[0]
                      ?.pricingMethod as pricingMethods)) === "VOLUME_BASED"
                    ? [
                        {
                          name: "length",
                          label: "Length (cm)",
                          type: "number" as const,
                          colSpan: 1 as const,
                          min: 0,
                        },
                        {
                          name: "width",
                          label: "Width (cm)",
                          type: "number" as const,
                          colSpan: 1 as const,
                          min: 0,
                        },
                        {
                          name: "height",
                          label: "Height (cm)",
                          type: "number" as const,
                          colSpan: 1 as const,
                          min: 0,
                        },
                      ]
                    : []),
                  ...((selectedPackagePricing &&
                    (selectedPackagePricing[0]
                      ?.pricingMethod as pricingMethods)) === "VOLUME_BASED"
                    ? [
                        {
                          name: "weight",
                          label: "Weight (kg)",
                          type: "number" as const,
                          required: true,
                        },
                      ]
                    : []),
                  ...((selectedPackagePricing &&
                    (selectedPackagePricing[0]
                      ?.pricingMethod as pricingMethods)) === "WEIGHT_BASED"
                    ? [
                        {
                          name: "weight",
                          label: "Weight (kg)",
                          type: "number" as const,
                          required: true,
                          colSpan: 2 as const,
                        },
                      ]
                    : []),

                  {
                    name: "notes",
                    label: "Notes",
                    type: "textarea",
                    colSpan: 2, // Full width in the left column
                  },
                ]}
                initialValues={currentFormValues} // Use state for initial values
                onSubmit={resetFormAndAdd} // Call the new handler
                layout="grid-2" // The form itself is a 2-column grid
                gridGap="gap-4"
                size="full" // The form should take full width of its column
                submitButtonText="Add Item to List"
              />
            </div>

            {/* Right side: Display list of added items with scroll and save button */}
            <div className="lg:col-span-1 p-6 bg-white shadow-lg rounded-xl font-sans flex flex-col h-[calc(108vh-10px)]">
              {" "}
              {/* Flex column and height for scroll */}
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
                Added Items
              </h2>
              {(orderItems as OrderItem[])?.length === 0 ? (
                <p className="text-gray-500 text-center mt-4">
                  No items added yet.
                </p>
              ) : (
                <ul className="space-y-4 overflow-y-auto pr-2 flex-grow">
                  {" "}
                  {/* overflow-y-auto and flex-grow */}
                  {(orderItems as OrderItem[])?.length > 0 &&
                    (orderItems as OrderItem[])?.map((item) => (
                      <li
                        key={item.id}
                        className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50 relative"
                      >
                        {" "}
                        {/* relative for positioning X */}
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.id.toString())}
                          className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors cursor-pointer"
                          aria-label={`Remove ${item.packageName}`}
                        >
                          <XCircleIcon className="w-6 h-6" />
                        </button>
                        <div className="flex items-start space-x-4">
                          {item.packagePicture && (
                            <img
                              src={item.packagePicture}
                              alt={item.packageName}
                              className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                            />
                          )}
                          {item.pricingMethod === "WEIGHT_BASED" && (
                            <div className="flex-grow">
                              <p className="text-lg font-semibold text-gray-800">
                                {item.packageName}
                              </p>
                              <p className="text-sm text-gray-600">
                                Quantity: {item.weight} Kg
                              </p>
                              {item.priceRule?.basePrice && (
                                <p className="text-sm text-gray-600">
                                  Unit/Base Price: RWF{" "}
                                  {item.priceRule.basePrice.toLocaleString()}
                                </p>
                              )}
                              {item.priceRule?.pricePerKg && (
                                <p className="text-sm text-gray-600">
                                  Price Per Kg if More Than 1 Kg: RWF{" "}
                                  {item.priceRule.pricePerKg.toLocaleString()}
                                </p>
                              )}
                              <p className="text-sm text-gray-600">
                                Total Price: RWF{" "}
                                {item.totalAmount.toLocaleString()}
                              </p>
                              {item.notes && (
                                <p className="text-sm text-gray-600 italic">
                                  Notes: {item.notes}
                                </p>
                              )}
                            </div>
                          )}

                          {item.pricingMethod === "ITEM_COUNT_BASED" && (
                            <div className="flex-grow">
                              <p className="text-lg font-semibold text-gray-800">
                                {item.packageName}
                              </p>
                              <p className="text-sm text-gray-600">
                                Items: {item.quantity} Items
                              </p>
                              {item.priceRule?.basePrice && (
                                <p className="text-sm text-gray-600">
                                  Unit/Base Price: RWF{" "}
                                  {item.priceRule.basePrice.toLocaleString()}
                                </p>
                              )}
                              {item.priceRule?.pricePerItem && (
                                <p className="text-sm text-gray-600">
                                  Price Per Item if More Than 1 Item: RWF{" "}
                                  {item.priceRule.pricePerItem.toLocaleString()}
                                </p>
                              )}
                              <p className="text-sm text-gray-600">
                                Total Price: RWF{" "}
                                {item.totalAmount.toLocaleString()}
                              </p>
                              
                              {item.notes && (
                                <p className="text-sm text-gray-600 italic">
                                  Notes: {item.notes}
                                </p>
                              )}
                            </div>
                          )}

                          {item.pricingMethod === "VOLUME_BASED" && (
                            <div className="flex-grow">
                              <p className="text-lg font-semibold text-gray-800">
                                {item.packageName}
                              </p>
                              <p className="text-sm text-gray-600">
                                Dimensions: {item.length} cm x {item.width} cm x{" "}
                                {item.height} cm
                              </p>
                              <p className="text-sm text-gray-600">
                                Weight: {item.weight} Kg
                              </p>
                              {item.priceRule?.basePrice && (
                                <p className="text-sm text-gray-600">
                                  Unit/Base Price: RWF{" "}
                                  {item.priceRule.basePrice.toLocaleString()}
                                </p>
                              )}
                              {item.priceRule?.pricePerVolume && (
                                <p className="text-sm text-gray-600">
                                  Price Per Volume cm³ : RWF{" "}
                                  {item.priceRule.pricePerVolume.toLocaleString()}
                                </p>
                              )}
                              <p className="text-sm text-gray-600">
                                Total Price: RWF{" "}
                                {item.totalAmount.toLocaleString()}
                              </p>
                             
                              {item.notes && (
                                <p className="text-sm text-gray-600 italic">
                                  Notes: {item.notes}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                </ul>
              )}
              {(orderItems as OrderItem[])?.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600">
                    Total Items: {(orderItems as OrderItem).length}
                  </p>
                </div>
              )}
              {(orderItems as OrderItem[])?.length > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end gap-4">
                  {/* invoice Button */}
                 
                  <button
                    type="button"
                    onClick={() => {
                      openModal();
                    }}
                    disabled={
                      (orderItems as OrderItem[])?.length === 0 || isPending
                    }
                    className="px-4 py-2 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {isPending ? (
                      <span className="flex items-center justify-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Paying ..
                      </span>
                    ) : (
                      "Click To Pay"
                    )}
                  </button>
                   <button
                    type="button"
                    onClick={() => {
                      openInvoiceModal();
                    }}
                    className="px-4 py-2 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    Generate Invoice
                  </button>
                </div>
              )}
            </div>


            {/* // payment modal */}
            
                        {isOpen && (
                          <Modal
                            isOpen={isOpen}
                            onClose={closeModal}
                            title="Payment"
                            showCloseButton={true}
                            size="xxl"
                          >
                            <PaymentForm
                              onSubmit={async (values) => {
                                await payOrder(values);
                              }}
                            />
                          </Modal>
                        )}
                        {isInvoiceOpen && (
                          <Modal
                            isOpen={isInvoiceOpen}
                            onClose={closeInvoiceModal}
                            title="Invoice"
                            showCloseButton={true}
                            size="xxl"
                          >
                            <Invoice invoice={invoiceData as any} />
                          </Modal>
                        )}
          </div>
          )

          : (
            <div className="m-auto text-center">
              <Alert
                color={AlertColor.Destructive}
                variant={AlertVariant.Filled}
                icon={<AlertCircleIcon />}
                alertTitle="No Prices assigned to Packaged, Please Create Prices for Your packages First."
                className="gap-2 block m-auto"
              >
                {/* Optional: You can add children here if needed */}
              </Alert>
              <Button
                onClick={() => router.push("/dashboard/partner/package-pricing/pricing")}
                size={"default"}
                type="button"
                variant={"outline"}
                className="mt-5 cursor-pointer"
              >
                Create Price First
              </Button>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}
