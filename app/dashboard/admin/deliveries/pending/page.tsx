"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useState } from "react"; // Import useState
const deliveries: Delivery[] = [
  {
    id: 1,
    orderId: 101,
    carrierName: "John Doe",
    deliveryNumber: "DEL123456",
    recipientName: "Jane Smith",
    proofOfDelivery: "https://example.com/proof.jpg",
    deliveryType: "Standard",
    originWarehouseName: "Warehouse A",
    destinationWarehouseName: "Warehouse B",
    status: "PENDING",
    createdAt: new Date().toISOString(),
  }
];


const filterByInTransit = deliveries.filter(delivery => delivery.status === "IN_TRANSIT");
export default function OrderPage() {
  const { isOpen, openModal, closeModal } = useModal();
  // State to hold the order items of the currently viewed order
  const [currentOrderItems, setCurrentOrderItems] = useState<OrderItem[]>([]);
  // State to hold the name of the customer for the modal title
  const [currentCustomerName, setCurrentCustomerName] = useState<string>("");

  const columns = [
    { header: "ID", accessor: "id", sortable: true },
    { header: "OrderId", accessor: 'orderId', sortable: true},
    { header: "Carrier", accessor: 'carrierName', sortable: true},
    { header: "Delivery Number", accessor: 'deliveryNumber', sortable: true},
    { header: "Recepient", accessor: 'recipientName', sortable: true},
    { header: "Proof", accessor: 'proofOfDelivery', sortable: true},
    { header: "Delivery Type", accessor: 'deliveryType', sortable: true},
    { header: "Origin", accessor: 'originWarehouseName', sortable: true},
    { header: "Destination", accessor: 'destinationWarehouseName', sortable: true},
    { header: "Vehicle Type", accessor: 'vehicleType', sortable: true},
    // Add a status column with conditional styling
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (value: string) => (
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
          value === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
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
          <button className="text-indigo-600 hover:text-indigo-900 cursor-pointer">
            Edit
          </button>
          <button className="text-red-600 hover:text-red-900 cursor-pointer">Delete</button>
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

  const filterByPending = deliveries.filter(delivery => delivery.status === "PENDING");

  const handleOpenModal = (order: Order) => {
    setCurrentOrderItems(order.orderItems || []); // Set items, default to empty array if undefined
    setCurrentCustomerName(order.customerName); // Set customer name for modal title
    openModal();
  };

  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                Waiting For Assignment
              </h1>
            </div>
            {/* <div className="mt-4 flex md:mt-0 md:ml-4">
                <Link href='/dashboard/orders/new'>
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
              >
                <PlusIcon className="w-5"/> New&nbsp;Order
              </button>
              </Link>
            </div> */}
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={filterByPending}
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
                  {currentOrderItems.map((item) => (
                    <li key={item.id} className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50">
                      <div className="flex items-center space-x-4">
                        {item.packagePicture && (
                          <img
                            src={item.packagePicture}
                            alt={item.packageName}
                            className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                          />
                        )}
                        <div className="flex-grow">
                          <p className="text-lg font-semibold text-gray-800">{item.packageName}</p>
                          <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                          {/* <p className="text-sm text-gray-600">Unit Price: RWF {item.unitPrice.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Total Price: RWF {(item.quantity * item.unitPrice).toLocaleString()}</p> */}
                          {(item.length > 0 || item.volume > 0) && (
                            <p className="text-sm text-gray-600">
                              {item.length > 0 && `Length: ${item.length} cm`}
                              {item.length > 0 && item.volume > 0 && ", "}
                              {item.volume > 0 && `Volume: ${item.volume} cm³`}
                            </p>
                          )}
                          {item.notes && <p className="text-sm text-gray-600 italic">Notes: {item.notes}</p>}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Modal>
        </div>
      </div>
    </main>
  );
}