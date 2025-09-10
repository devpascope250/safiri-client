"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useState } from "react"; // Import useState
import { useApi } from "@/lib/hooks/api-hooks";
import { deliveryTypes } from "@/utils/u_status";

export default function InprogressOrderPage() {
  const {useApiQuery } = useApi();
  const { data:orders, isLoading, isError } = useApiQuery<newOrderPag>(["orders"],'/orders');
  const { isOpen, openModal, closeModal } = useModal();
  // State to hold the order items of the currently viewed order
  const [currentOrderItems, setCurrentOrderItems] = useState<OrderItem[]>([]);
  // State to hold the name of the customer for the modal title
  const [currentCustomerName, setCurrentCustomerName] = useState<string>("");

  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    { header: "Customer", accessor: "customerName", sortable: true },
    { header: "Phone", accessor: "customerPhone", sortable: true },
    { header: "Amount", accessor: "totalAmount", sortable: true },
    { header: "Type", accessor: "deliveryType", sortable: true ,
      render: (stype: string) => (
        <span>{deliveryTypes.find((type) => type.value === stype)?.label || "Unknown"}</span>
      )
    },
    { header: "Origin", accessor: "originWarehouse", sortable: true },
    { header: "Destination", accessor: "destinationWarehouse", sortable: true },
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (value: OrderStatus) => (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
          value === "DELIVERED" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}>
          {value}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (value: number, row: Order) => ( // Ensure row type is Order
        <div className="flex space-x-2">
          {/* <button className="text-indigo-600 hover:text-indigo-900 cursor-pointer">
            Edit
          </button>
          <button className="text-red-600 hover:text-red-900 cursor-pointer">Delete</button> */}
          {/* view Items */}
          <button
            className="text-blue-600 hover:text-blue-900 cursor-pointer"
            onClick={() => handleOpenModal(row)} // Pass the entire row object
          >
            Items
          </button>
        </div>
      ),
    },
  ];

  const handleOpenModal = (order: Order) => {
    setCurrentOrderItems(order.orderItems || []); // Set items, default to empty array if undefined
    setCurrentCustomerName(order.customerName); // Set customer name for modal title
    openModal();
  };

  // filter orders to only show those with status "IN_PROGRESS"
  const in_progress = orders?.orders?.filter(order => (order.status === "PROCESSING" || order.status === "PENDING"));
  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                Orders
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
                <Link href='/dashboard/orders/new'>
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
              >
                <PlusIcon className="w-5"/> New&nbsp;Order
              </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={in_progress  || []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />
          <Modal
            isOpen={isOpen}
            onClose={closeModal}
            title={`Order Items for ${currentCustomerName}`}
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          >
            {currentOrderItems.length === 0 ? (
              <p className="text-gray-600 text-center py-4">No order items for this customer.</p>
            ) : (
              <div className="max-h-96 overflow-y-auto"> {/* Added max-height and overflow for scroll */}
                <ul className="space-y-4">
                  {currentOrderItems.length === 0 ? (
                <p className="text-gray-600 text-center py-4">
                  No order items for this customer.
                  {/* <button
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 cursor-pointer"
                    onClick={() => {
                      router.push(
                        `/dashboard/staff/orders/${currentOrder?.id}/items`
                      );
                    }}
                  >
                    Add New Item
                  </button> */}
                </p>
              ) : (
                <div className="max-h-96 overflow-y-auto">
                  {" "}
                  {/* Added max-height and overflow for scroll */}
                  <ul className="space-y-4">
                    {currentOrderItems.map((item) => (
                      <li
                        key={item.id}
                        className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50"
                      >
                        <div className="flex items-center space-x-4">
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
                  {/* add button for change */}
                  {/* <div className="flex justify-end mt-4">
                    <button
                      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 cursor-pointer"
                      onClick={() => {
                        router.push(
                          `/dashboard/staff/orders/${currentOrderItems[0]?.orderId}/items`
                        );
                      }}
                    >
                      Edit Order
                    </button>
                  </div> */}
                </div>
              )}
                </ul>
              </div>
            )}
          </Modal>
        </div>
      </div>
    </main>
  );
}