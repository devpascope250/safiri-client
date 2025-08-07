"use client";
import { ReusableForm } from "@/components/ReusableForm"; // Adjust path as needed
import { ArrowLeftIcon, XCircleIcon } from "@heroicons/react/24/outline"; // Import XCircleIcon for remove
import Link from "next/link";
import React, { useState, useEffect } from "react"; // Import useEffect
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { useApi } from "@/lib/hooks/api-hooks"; // Adjust path as needed
import { useAuth } from "@/context/AuthContext";
// --- Type Definitions for Form and Items ---
interface PackageFormValues {
  packageName: string;
  packagePicture: File | null; // Changed to File | null for single file
  quantity: number | ""; // Allow empty string for initial value, then expect number
  unitPrice: number | "";
  length: number | "";
  volume: number | "";
  notes: string;
}

export default function UsersPage() {
  const { user } = useAuth();
  const orderId = useParams()?.id!;
  
const formRef = React.useRef<{ resetForm: () => void }>(null);
  // Get the order ID from the URL parameters
  const { useApiPost, useApiQuery, useApiDelete, queryClient } = useApi(); // Custom hook for API calls
  
  // Initial values for the form (important for resetting)
  const initialFormValues: PackageFormValues = {
    packageName: "",
    packagePicture: null, // Initial file input as null
    quantity: "",
    unitPrice: "",
    length: "",
    volume: "",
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
        queryClient.invalidateQueries({queryKey: ["order-item"]})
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
    },
  );
  // get all orderItem
  const { data: orderItems, isLoading } = useApiQuery(['order-item'], `/order-item/${orderId}`);
  
  // Clean up Blob URLs when component unmounts or items change
const resetFormAndAdd = async (values: PackageFormValues) => {
  const formData = new FormData();
  
  // Append all fields (numbers will be strings in FormData)
  formData.append('packageName', values.packageName);
  formData.append('quantity', values.quantity.toString());
  formData.append('unitPrice', values.unitPrice.toString());
  
  // Optional fields
  if (values.length) formData.append('length', values.length.toString());
  if (values.volume) formData.append('volume', values.volume.toString());
  if (values.notes) formData.append('notes', values.notes);
  
  // Handle packagePicture
  if (values.packagePicture) {
    formData.append('packagePicture', values.packagePicture);
  }

  try {
    await mutateAsync(formData);
  } catch (error) {
    console.error("Error adding item:", error);
  }
  };
  const { mutate: deleteIem} = useApiDelete(['order-item'], `/order-item`, {
      onSuccess: () => {
        toast.success("Item deleted successfully!");
        queryClient.invalidateQueries({queryKey: ["order-item"]})
      },
      onError: (error) => {
        toast.error(
          error.message ||
            error.fullMessage ||
            "Failed to delete item. Please try again."
        );
        console.error("Error deleting item:", error);
      }
    }
    );
  const handleRemoveItem = (id: string) => {
    deleteIem({id: id});
  };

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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side: Form for adding items */}
            <div className="lg:col-span-1">
              <ReusableForm<PackageFormValues>
                ref={formRef}
                formTitle="Add New Package Item"
                fields={[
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
                  {
                    name: "quantity",
                    label: "Quantity",
                    type: "number",
                    required: true,
                    colSpan: 2, // This will take full width in the left column
                    min: 1, // Example min value
                  },
                  {
                    name: "unitPrice",
                    label: "Unit Price (RWF)",
                    type: "number",
                    colSpan: 1,
                    required: true,
                    min: 0, // Price cannot be negative
                  },
                  {
                    name: "length",
                    label: "Length (cm)",
                    type: "number",
                    colSpan: 1,
                    min: 0,
                  },
                  {
                    name: "volume",
                    label: "Volume (cm³)",
                    type: "number",
                    colSpan: 1,
                    min: 0,
                  },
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
                  {(orderItems as OrderItem[])?.length > 0 && (orderItems as OrderItem[])?.map((item) => (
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
                        <div className="flex-grow">
                          <p className="text-lg font-semibold text-gray-800">
                            {item.packageName}
                          </p>
                          <p className="text-sm text-gray-600">
                            Quantity: {item.quantity}
                          </p>
                          <p className="text-sm text-gray-600">
                            {/* Unit Price: RWF {item.unitPrice.toLocaleString()} */}
                          </p>
                          {/* <p className="text-sm text-gray-600">
                            Total Price: RWF {item.totalPrice.toLocaleString()}
                          </p> */}
                          {Number(item.length) > 0 && (
                            <p className="text-sm text-gray-600">
                              Length: {item.length} cm
                            </p>
                          )}
                          {Number(item.volume) > 0 && (
                            <p className="text-sm text-gray-600">
                              Volume: {item.volume} cm³
                            </p>
                          )}
                          {item.notes && (
                            <p className="text-sm text-gray-600 italic">
                              Notes: {item.notes}
                            </p>
                          )}
                        </div>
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
              {/* {orderItems.length > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveToDatabase}
                    disabled={orderItems.length === 0 || isPending}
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
                        Saving...
                      </span>
                    ) : (
                      "Save All Items to Database"
                    )}
                  </button>
                </div>
              )} */}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
