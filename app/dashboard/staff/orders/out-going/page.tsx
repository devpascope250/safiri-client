"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react"; // Import useState
import { useApi } from "@/lib/hooks/api-hooks";
import toast from "react-hot-toast";
import { DropdownActions } from "@/components/DropdownActions";
import { ReusableForm } from "@/components/ReusableForm";
import { deliveryTypes, orderStatus, paymentStatuses } from "@/utils/u_status";
import { myRoutes } from "@/utils/routes";
import LabelPreview from "@/components/LabelPreview";
import PrintableLabel from "@/components/PrintableLabel";
import { socketService } from "@/lib/socketService";
import { socketNamespace } from "@/utils/socketNamespace";

interface Status {
  orderId?: string;
  status: OrderStatus;
}
interface updateForm {
  customerName: string;
  customerPhone: string;
  recipientName: string;
  deliveryType: string;
  originWarehouseId: string;
  destinationWarehouseId: string;
  destinationAddress: string;
}
export default function OrderPage() {
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const router = useRouter();
  const { useApiQuery, useApiDelete, useApiPut, queryClient } = useApi();
  // get all warehouses
  const { data: warehouses, isLoading: isLoadingWarehouses } = useApiQuery(
    ["warehouses"],
    myRoutes.get.warehouse.get_my_own_active_warehouses
  );

  const OriginWarehouse = (Array.isArray(warehouses) ? warehouses : []).map(
    (warehouse) => ({
      value: warehouse.id,
      label: warehouse.name,
    })
  );

  const DestinationWarehouse = (
    Array.isArray(warehouses) ? warehouses : []
  ).map((warehouse) => ({
    value: warehouse.id,
    label: warehouse.name,
  }));

  const {
    data: orders,
    isLoading,
    error,
  } = useApiQuery<newOrderPag>(
    ["out-going-orders"],
    myRoutes.get.orders.get_all_outgoint_to_warehouse,
    {
      enabled: true, // Ensure this runs on component mount
      refetchOnWindowFocus: false, // Optional: prevents refetching on window focus
      refetchOnReconnect: true, // Optional: refetches when the user reconnects
    }
  );
  const { isOpen, openModal, closeModal } = useModal();
  const {
    isOpen: PrintModal,
    openModal: openPrintModal,
    closeModal: closePrintModal,
  } = useModal();
  const [isPrinting, setIsPrinting] = useState(false);
  const {
    isOpen: EditModal,
    openModal: openEditModal,
    closeModal: closeEditModal,
  } = useModal();
  const {
    isOpen: StatusModal,
    openModal: openStatusModal,
    closeModal: closeStatusModal,
  } = useModal();
  // State to hold the order items of the currently viewed order
  const [currentOrderItems, setCurrentOrderItems] = useState<OrderItem[]>([]);
  // State to hold the name of the customer for the modal title
  const [currentCustomerName, setCurrentCustomerName] = useState<string>("");
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const columns = [
    {
      header: "Select",
      accessor: "id",
      sortable: false,
      render: (value: string) => (
        <input
          type="checkbox"
          checked={selectedOrders.includes(value)}
          onChange={() => toggleOrderSelection(value)}
          className="h-4 w-4"
        />
      ),
    },
    // { header: "ID", accessor: "id", sortable: true },
    { header: "Customer", accessor: "customerName", sortable: true },
    { header: "Phone", accessor: "customerPhone", sortable: true },
    {
      header: "Type",
      accessor: "deliveryType",
      sortable: true,
      render: (value: string) =>
        deliveryTypes.find((type) => type.value === value)?.label || "N/A",
    },
    { header: "Origin", accessor: "originWarehouseName", sortable: true },
    {
      header: "Destination",
      accessor: "destinationWarehouseName",
      sortable: true,
    },
    { header: "Address", accessor: "destinationAddress", sortable: true },
    {
      header: "Amount",
      accessor: "totalAmount",
      sortable: true,
      render: (value: number) => `RWF ${value.toLocaleString()}`,
    },
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (value: OrderStatus, row: Order) => (
        // use toolTip to show the status
        <span
          title={
            'change status to any of the following: "PENDING", "IN_TRANSIT", "DELIVERED", "CANCELLED"'
          }
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full cursor-pointer ${
            value === "PENDING" || value === "DELIVERED"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
          onClick={() => handleOpenStatusModal(row)}
        >
          {orderStatus.find((status) => status.value === value)?.label || "N/A"}
        </span>
      ),
    },
    // payment status
    {
      header: "Payment Status",
      accessor: "paymentStatus",
      sortable: true,
      render: (value: PaymentStatus) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            value === "PAID"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {paymentStatuses.find((status) => status.value === value)?.label ||
            "N/A"}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (
        value: number,
        row: Order // Ensure row type is Order
      ) => (
        <div className="flex space-x-2">
          <DropdownActions
            onDelete={() =>
              handleDeleteOrder(row.id.toString(), row.status as OrderStatus)
            }
            onView={() => handleOpenModal(row)}
            onEdit={() => handleEditModal(row)}
            // customActions={[
            //   {
            //     icon: (
            //       <PrinterIcon className="mr-3 h-5 w-5 text-gray-400 cursor-pointer" />
            //     ),
            //     label: "Print Label",
            //     onClick: () => {
            //       openPrintModal();
            //     },
            //   },
            // ]}
          />
        </div>
      ),
    },
  ];

  const toggleOrderSelection = (orderId: string) => {
    setSelectedOrders((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handlePrint = (orderIds: string[]) => {
    setSelectedOrders(orderIds);
    setIsPrinting(true);

    // Wait for React to render it
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 500);
  };

  const handleOpenModal = (order: Order) => {
    setCurrentOrderItems(order.orderItems || []); // Set items, default to empty array if undefined
    setCurrentCustomerName(order.customerName); // Set customer name for modal title
    openModal();
  };

  // open Edit modal

  const handleEditModal = (order: Order) => {
    setCurrentOrder(order);
    openEditModal();
  };
  // delete order
  const { mutate: deleteOrder } = useApiDelete(
    ["out-going-orders"],
    "/orders",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["out-going-orders"] }); // Invalidate the orders query to refresh data
        toast.success("Order deleted successfully");
      },
      onError: (error) => {
        toast.error(`Failed to delete order: ${error.message}`);
      },
    }
  );
  const handleDeleteOrder = (orderId: string, status: OrderStatus) => {
    if (status !== "PENDING" && status !== "CANCELLED") {
      toast.error("You can only delete pending or cancelled orders");
      return;
    }

    if (confirm("Are you sure you want to delete this order?")) {
      deleteOrder({ id: orderId });
    }
  };

  // update order
  const { mutateAsync: updateOrder } = useApiPut(
    ["out-going-orders"],
    `/orders/${currentOrder?.id}`,
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["orders"] }); // Invalidate the orders query to refresh data
        toast.success("Order updated successfully");
        closeEditModal();
      },
      onError: (error) => {
        toast.error(`Failed to update order: ${error.message}`);
      },
    }
  );

  // update order status
  const { mutateAsync: updateOrderStatus } = useApiPut(
    ["out-going-orders"],
    `/orders/${currentOrder?.id}/status`,
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["out-going-orders"] }); // Invalidate the orders query to refresh data
        toast.success("Order status updated successfully");
        closeStatusModal();
      },
      onError: (error) => {
        toast.error(
          error.fullMessage || error.message || "Failed to update order status"
        );
      },
    }
  );
  const handleOpenStatusModal = (order: Order) => {
    setCurrentOrder(order);
    openStatusModal();
  };

  const handleUpdateOrderStatus = async (values: Status) => {
    if (values.status === "DELIVERED") {
      toast.error("You cannot update a delivered order");
      return;
    }

    if (confirm("Are you sure you want to update this order?")) {
      values.orderId = currentOrder?.id?.toString();
      await updateOrderStatus(values);
    }
  };

  const handleUpdateOrders = async (values: any) => {
    if (values.originWarehouseId === values.destinationWarehouseId) {
      toast.error(
        "Origin warehouse must be different from destination warehouse"
      );
      return;
    }
    await updateOrder(values);
  };

  useEffect(() => {
    const handleResult = (order: any) => {
      if (order.refresh_order) {
        queryClient.invalidateQueries({ queryKey: ["out-going-orders"] });
      }
    };

    socketService.onWhenConnected(
      socketNamespace.UPDATE_STAFF_OUTGOING_ORDER,
      handleResult
    );
    return () => {
      socketService.off(socketNamespace.UPDATE_STAFF_OUTGOING_ORDER);
    };
  });

  return (
    <>
      <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
        <div className="bg-white shadow">
          <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
            <div className="py-6 md:flex md:items-center md:justify-between">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                  OutGoing Orders
                </h1>
              </div>

              <div className="mt-4 flex md:mt-0 md:ml-4">
                {selectedOrders.length > 0 && (
                  <>
                    <button
                      onClick={() => setShowPreview(true)}
                      disabled={selectedOrders.length === 0}
                      className={`px-4 py-2 rounded-md mr-4 ${
                        selectedOrders.length === 0
                          ? "bg-gray-300 cursor-not-allowed"
                          : "bg-blue-500 hover:bg-blue-600 text-white"
                      }`}
                    >
                      Preview Selected ({selectedOrders.length})
                    </button>
                    <button
                      onClick={() => handlePrint(selectedOrders)}
                      disabled={selectedOrders.length === 0}
                      className={`px-4 py-2 rounded-md ${
                        selectedOrders.length === 0
                          ? "bg-gray-300 cursor-not-allowed"
                          : "bg-green-500 hover:bg-green-600 text-white"
                      }`}
                    >
                      Print Selected ({selectedOrders.length})
                    </button>
                  </>
                )}
                <Link href="/dashboard/staff/orders/new">
                  <button
                    type="button"
                    className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                  >
                    <PlusIcon className="w-5" /> New&nbsp;Order
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
            <DataTable
              data={orders?.orders || []} // Use the fetched orders or an empty array
              columns={columns}
              pageSize={10}
              searchable
              pagination
            />
            {isOpen && (
              <Modal
                isOpen={isOpen}
                onClose={closeModal}
                title={`Order Items for ${currentCustomerName}`}
                size="xxl"
                showCloseButton={true}
                closeOnOutsideClick={true}
              >
                {currentOrderItems.length === 0 ? (
                  <p className="text-gray-600 text-center py-4">
                    No order items for this customer.
                    <button
                      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 cursor-pointer"
                      onClick={() => {
                        router.push(
                          `/dashboard/staff/orders/${currentOrder?.id}/items`
                        );
                      }}
                    >
                      Add New Item
                    </button>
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
                                  Dimensions: {item.length} cm x {item.width} cm
                                  x {item.height} cm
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
                    <div className="flex justify-end mt-4">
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
                    </div>
                  </div>
                )}
              </Modal>
            )}
            {EditModal && (
              <Modal
                isOpen={EditModal}
                onClose={closeEditModal}
                title="Create New Order"
                size="xl"
                showCloseButton={true}
                closeOnOutsideClick={true}
              >
                <ReusableForm<updateForm>
                  fields={[
                    {
                      name: "customerName",
                      label: "Customer Name",
                      required: true,
                      colSpan: 1,
                    },
                    {
                      name: "customerPhone",
                      label: "Customer Phone",
                      required: true,
                      colSpan: 1,
                    },
                    {
                      name: "recipientName",
                      label: "Recipient Name",
                      required: true,
                      colSpan: 1,
                      type: "text",
                    },
                    {
                      name: "deliveryType",
                      label: "Delivery Type",
                      type: "select",
                      options: deliveryTypes,
                      colSpan: 1,
                      required: true,
                    },
                    {
                      name: "originWarehouseId",
                      label: "Origin Warehouse",
                      type: "select",
                      options: OriginWarehouse,
                      colSpan: 1,
                      required: true,
                    },
                    {
                      name: "destinationWarehouseId",
                      label: "Destination Warehouse",
                      type: "select",
                      options: DestinationWarehouse,
                      colSpan: 1,
                      required: true,
                    },
                    {
                      name: "destinationAddress",
                      label: "Destination Address",
                      type: "text",

                      colSpan: 2,
                    },
                  ]}
                  initialValues={{
                    customerName: currentOrder?.customerName || "",
                    customerPhone: currentOrder?.customerPhone || "",
                    recipientName: currentOrder?.recipientName || "",
                    deliveryType: currentOrder?.deliveryType || "",
                    originWarehouseId: currentOrder?.originWarehouseId || "",
                    destinationWarehouseId:
                      currentOrder?.destinationWarehouseId || "",
                    destinationAddress: currentOrder?.destinationAddress || "",
                  }}
                  onSubmit={handleUpdateOrders}
                  layout="grid-2"
                  gridGap="gap-4"
                  size="full"
                />
              </Modal>
            )}

            {/* modal for change status */}
            {StatusModal && (
              <Modal
                isOpen={StatusModal}
                onClose={closeStatusModal}
                title={`Change Status`}
                size="sm"
                showCloseButton={true}
                closeOnOutsideClick={true}
              >
                <ReusableForm<Status>
                  fields={[
                    {
                      name: "status",
                      label: "Status",
                      type: "select",
                      options: orderStatus,
                      colSpan: 2,
                      required: true,
                    },
                  ]}
                  initialValues={{
                    status: (currentOrder?.status as OrderStatus) || "PENDING",
                  }}
                  onSubmit={handleUpdateOrderStatus}
                  layout="grid-2"
                  gridGap="gap-4"
                  size="full"
                />
              </Modal>
            )}

            {PrintModal && (
              <Modal
                isOpen={PrintModal}
                onClose={closePrintModal}
                title={`Print`}
                size="full"
                showCloseButton={true}
                closeOnOutsideClick={true}
              >
                <div className="flex flex-col items-center justify-center">
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Print
                  </button>
                </div>
              </Modal>
            )}

            {showPreview && (
              <LabelPreview
                orders={
                  orders?.orders?.filter((order) =>
                    selectedOrders.includes(order.id.toString())
                  ) ?? []
                }
                onPrint={handlePrint}
                onClose={() => setShowPreview(false)}
                // deliveryCompany="QuickShip Logistics"
              />
            )}
          </div>
        </div>
      </main>

      {isPrinting && (
        <div className="print-container">
          {selectedOrders.map((orderId) => {
            const order = orders?.orders.find((o) => o.id.toString() === orderId);
            return order ? (
              <PrintableLabel
                key={orderId}
                order={order as Order}
                // deliveryCompany="QuickShip Logistics"
              />
            ) : null;
          })}
        </div>
      )}
    </>
  );
}
